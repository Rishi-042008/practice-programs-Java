/**
 * SIDSS - Placement, Training & Skills Module
 */

function getTrainingRecords(sessionId, params) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL, 'all']);
    params = params || {};
    var data = getSheetData_(SHEETS.TRAINING);
    var result = paginate_(data.rows, params.page, params.pageSize, params.search, params.sortField, params.sortDir, params.filters);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function saveTraining(sessionId, record, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var row = {
      USN: record.usn,
      Training_Course_Name: record.courseName,
      Provider: record.provider,
      Duration: record.duration,
      Start_Date: record.startDate,
      End_Date: record.endDate,
      Certificate_File_Link: record.certificateLink || ''
    };
    if (rowIndex) {
      var data = getSheetData_(SHEETS.TRAINING);
      var existing = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
      updateRow_(SHEETS.TRAINING, rowIndex, row);
      logAudit(sessionId, 'EDIT', SHEETS.TRAINING, rowIndex, existing, row);
    } else {
      var idx = appendRow_(SHEETS.TRAINING, row);
      logAudit(sessionId, 'ADD', SHEETS.TRAINING, idx, '', row);
    }
    return success_({}, 'Training record saved');
  } catch (e) {
    return error_(e.message);
  }
}

function deleteTraining(sessionId, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.TRAINING);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');
    logAudit(sessionId, 'DELETE', SHEETS.TRAINING, rowIndex, row, '');
    deleteRow_(SHEETS.TRAINING, rowIndex);
    return success_({}, 'Training record deleted');
  } catch (e) {
    return error_(e.message);
  }
}

function getSkillsRecords(sessionId, params) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL, 'all']);
    params = params || {};
    var data = getSheetData_(SHEETS.SKILLS);
    var result = paginate_(data.rows, params.page, params.pageSize, params.search, params.sortField, params.sortDir, params.filters);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function saveSkill(sessionId, record, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var row = {
      USN: record.usn,
      Skill_Name: record.skillName,
      'Skill_Level ': record.skillLevel,
      Verified_By: record.verifiedBy || '',
      Date_Added: record.dateAdded || new Date()
    };
    if (rowIndex) {
      var data = getSheetData_(SHEETS.SKILLS);
      var existing = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
      updateRow_(SHEETS.SKILLS, rowIndex, row);
      logAudit(sessionId, 'EDIT', SHEETS.SKILLS, rowIndex, existing, row);
    } else {
      var idx = appendRow_(SHEETS.SKILLS, row);
      logAudit(sessionId, 'ADD', SHEETS.SKILLS, idx, '', row);
    }
    return success_({}, 'Skill record saved');
  } catch (e) {
    return error_(e.message);
  }
}

function deleteSkill(sessionId, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.SKILLS);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');
    logAudit(sessionId, 'DELETE', SHEETS.SKILLS, rowIndex, row, '');
    deleteRow_(SHEETS.SKILLS, rowIndex);
    return success_({}, 'Skill record deleted');
  } catch (e) {
    return error_(e.message);
  }
}

function getPlacementRecords(sessionId, params) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL, 'all']);
    params = params || {};
    var data = getSheetData_(SHEETS.PLACEMENT);
    var result = paginate_(data.rows, params.page, params.pageSize, params.search, params.sortField, params.sortDir, params.filters);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function savePlacement(sessionId, record, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var row = {
      USN: record.usn,
      Company_Name: record.companyName,
      Job_Role: record.jobRole,
      Package_LPA: record.packageLPA,
      'Offer_Type ': record.offerType,
      Placement_Date: record.placementDate,
      Status: record.status || 'Placed'
    };
    if (rowIndex) {
      var data = getSheetData_(SHEETS.PLACEMENT);
      var existing = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
      updateRow_(SHEETS.PLACEMENT, rowIndex, row);
      logAudit(sessionId, 'EDIT', SHEETS.PLACEMENT, rowIndex, existing, row);
    } else {
      var idx = appendRow_(SHEETS.PLACEMENT, row);
      logAudit(sessionId, 'ADD', SHEETS.PLACEMENT, idx, '', row);
    }
    updateStudentReport_(record.usn);
    return success_({}, 'Placement record saved');
  } catch (e) {
    return error_(e.message);
  }
}

function deletePlacement(sessionId, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.PLACEMENT);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');
    logAudit(sessionId, 'DELETE', SHEETS.PLACEMENT, rowIndex, row, '');
    deleteRow_(SHEETS.PLACEMENT, rowIndex);
    updateStudentReport_(row.USN);
    return success_({}, 'Placement record deleted');
  } catch (e) {
    return error_(e.message);
  }
}

function searchStudents(sessionId, query) {
  try {
    requireSession_(sessionId);
    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var q = String(query || '').toUpperCase();
    var results = rosterData.rows.filter(function(s) {
      return String(s.USN).toUpperCase().indexOf(q) !== -1 ||
        String(s.Name).toUpperCase().indexOf(q) !== -1;
    }).slice(0, 20);
    return success_({ students: results });
  } catch (e) {
    return error_(e.message);
  }
}
