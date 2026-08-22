/**
 * SIDSS - Audit Log Module
 */

function logAudit(sessionId, action, sheet, row, before, after) {
  try {
    var actor = 'System';
    if (sessionId) {
      var session = getSession_(sessionId);
      if (session) actor = session.email;
    }
    appendRow_(SHEETS.AUDIT_LOG, {
      Timestamp: new Date(),
      'Actor Email': actor,
      Action: action,
      Sheet: sheet,
      Row: row,
      Before: before ? JSON.stringify(before) : '',
      After: after ? JSON.stringify(after) : ''
    });
  } catch (e) {
    Logger.log('Audit log error: ' + e.message);
  }
}

function getAuditLogs(sessionId, params) {
  try {
    requireRole_(sessionId, [ROLES.PRINCIPAL, ROLES.HOD, ROLES.INSTITUTE_ADMIN]);
    params = params || {};
    var data = getSheetData_(SHEETS.AUDIT_LOG);
    var result = paginate_(
      data.rows.reverse(),
      params.page,
      params.pageSize,
      params.search,
      params.sortField || 'Timestamp',
      params.sortDir || 'desc',
      params.filters
    );
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function getPendingEditRequests(sessionId) {
  try {
    requireRole_(sessionId, [ROLES.HOD, ROLES.PRINCIPAL]);
    var session = requireSession_(sessionId);
    var data = getSheetData_(SHEETS.AUDIT_LOG);
    var pending = data.rows.filter(function(r) {
      return r.Action === 'EDIT_REQUEST' && String(r.After || '').indexOf('"status":"pending"') !== -1;
    });

    if (normalizeRole_(session.role) === ROLES.HOD) {
      pending = pending.filter(function(r) {
        try {
          var after = JSON.parse(r.After);
          return canAccessDepartment_(session, after.department);
        } catch (e) {
          return false;
        }
      });
    }

    return success_({ requests: pending.reverse() });
  } catch (e) {
    return error_(e.message);
  }
}

function processEditRequest(sessionId, requestRowIndex, approve) {
  try {
    var session = requireRole_(sessionId, [ROLES.HOD, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.AUDIT_LOG);
    var request = data.rows.find(function(r) { return r._rowIndex === requestRowIndex; });
    if (!request) return error_('Request not found');

    var after = JSON.parse(request.After);
    if (after.status !== 'pending') return error_('Request already processed');

    if (!canAccessDepartment_(session, after.department)) {
      return error_('Access denied for this department');
    }

    after.status = approve ? 'approved' : 'rejected';
    after.processedBy = session.email;
    after.processedDate = new Date().toISOString();

    updateRow_(SHEETS.AUDIT_LOG, requestRowIndex, {
      After: JSON.stringify(after),
      Action: approve ? 'EDIT_APPROVED' : 'EDIT_REJECTED'
    });

    if (approve && after.academicRowIndex) {
      updateRow_(SHEETS.ACADEMICS, after.academicRowIndex, {
        Edit_Status: 'Approved',
        Approved_By: session.email,
        Approval_Date: new Date()
      });
    }

    logAudit(sessionId, approve ? 'APPROVE_EDIT' : 'REJECT_EDIT', SHEETS.ACADEMICS, after.academicRowIndex, request.After, after);
    return success_({}, approve ? 'Edit request approved' : 'Edit request rejected');
  } catch (e) {
    return error_(e.message);
  }
}

function isEditApproved_(usn, subjectCode) {
  var data = getSheetData_(SHEETS.AUDIT_LOG);
  for (var i = data.rows.length - 1; i >= 0; i--) {
    var r = data.rows[i];
    if (r.Action === 'EDIT_APPROVED' || (r.Action === 'EDIT_REQUEST' && String(r.After).indexOf('"status":"approved"') !== -1)) {
      try {
        var after = JSON.parse(r.After);
        if (String(after.usn).toUpperCase() === String(usn).toUpperCase() &&
            String(after.subjectCode) === String(subjectCode) &&
            after.status === 'approved') {
          return true;
        }
      } catch (e) { /* skip */ }
    }
  }
  return false;
}
