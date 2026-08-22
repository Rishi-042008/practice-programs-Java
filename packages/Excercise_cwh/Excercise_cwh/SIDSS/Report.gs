/**
 * SIDSS - Reports, Admissions, Rosters, Fees Module
 */

function getRosterRecords(sessionId, params) {
  try {
    var session = requireSession_(sessionId);
    params = params || {};
    var data = getSheetData_(SHEETS.ROSTERS);
    var filtered = filterByScope_(session, data.rows);
    var filters = params.filters || {};
    if (filters.Year) filtered = filtered.filter(function(r) { return String(r.Year) === String(filters.Year); });
    if (filters.Section) filtered = filtered.filter(function(r) { return String(r.Section) === String(filters.Section); });
    if (filters.Department) filtered = filtered.filter(function(r) { return String(r.Department) === String(filters.Department); });
    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function getAdmissionsRecords(sessionId, params) {
  try {
    requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    params = params || {};
    var data = getSheetData_(SHEETS.ADMISSIONS);
    var result = paginate_(data.rows, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function saveAdmission(sessionId, record, rowIndex) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var row = {
      USN: record.usn,
      Name: record.name,
      "Father's_Name": record.fatherName,
      "Mother's_Name": record.motherName,
      Phone: record.phone,
      Email: record.email,
      Address: record.address,
      Prev_Qualification: record.prevQualification,
      Admission_Date: record.admissionDate || new Date(),
      Course: record.course,
      Semester: record.semester,
      Section: record.section
    };

    if (rowIndex) {
      var data = getSheetData_(SHEETS.ADMISSIONS);
      var existing = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
      updateRow_(SHEETS.ADMISSIONS, rowIndex, row);
      logAudit(sessionId, 'EDIT', SHEETS.ADMISSIONS, rowIndex, existing, row);
      syncRosterFromAdmission_(session, row, existing.USN);
    } else {
      var idx = appendRow_(SHEETS.ADMISSIONS, row);
      logAudit(sessionId, 'ADD', SHEETS.ADMISSIONS, idx, '', row);
      syncRosterFromAdmission_(session, row, null);
    }
    return success_({}, 'Admission saved successfully');
  } catch (e) {
    return error_(e.message);
  }
}

function syncRosterFromAdmission_(session, admission, oldUsn) {
  var year = deriveYearFromUSN_(admission.USN) || admission.Semester;
  var rosterRow = {
    USN: admission.USN,
    Name: admission.Name,
    Department: admission.Course,
    Year: year,
    Section: admission.Section,
    CGPA: 0,
    Backlogs: 0
  };

  var rosterData = getSheetData_(SHEETS.ROSTERS);
  var existing = rosterData.rows.find(function(r) {
    return String(r.USN).toUpperCase() === String(admission.USN).toUpperCase() ||
      (oldUsn && String(r.USN).toUpperCase() === String(oldUsn).toUpperCase());
  });

  if (existing) {
    rosterRow.CGPA = existing.CGPA || 0;
    rosterRow.Backlogs = existing.Backlogs || 0;
    updateRow_(SHEETS.ROSTERS, existing._rowIndex, rosterRow);
    logAudit(null, 'EDIT', SHEETS.ROSTERS, existing._rowIndex, existing, rosterRow);
  } else {
    var idx = appendRow_(SHEETS.ROSTERS, rosterRow);
    logAudit(null, 'ADD', SHEETS.ROSTERS, idx, '', rosterRow);
  }
  updateStudentReport_(admission.USN);
}

function deriveYearFromUSN_(usn) {
  var match = String(usn).match(/^(\d)/);
  return match ? match[1] : '';
}

function deleteAdmission(sessionId, rowIndex) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.ADMISSIONS);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');

    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var roster = rosterData.rows.find(function(r) {
      return String(r.USN).toUpperCase() === String(row.USN).toUpperCase();
    });
    if (roster) {
      logAudit(sessionId, 'DELETE', SHEETS.ROSTERS, roster._rowIndex, roster, '');
      deleteRow_(SHEETS.ROSTERS, roster._rowIndex);
    }

    logAudit(sessionId, 'DELETE', SHEETS.ADMISSIONS, rowIndex, row, '');
    deleteRow_(SHEETS.ADMISSIONS, rowIndex);
    return success_({}, 'Admission deleted');
  } catch (e) {
    return error_(e.message);
  }
}

function getFeeRecords(sessionId, params) {
  try {
    var session = requireSession_(sessionId);
    params = params || {};
    var data = getSheetData_(SHEETS.FEE_DETAILS);
    var usns = getScopedUSNs_(session);
    var filtered = data.rows.filter(function(r) {
      return usns.indexOf(String(r.USN).toUpperCase()) !== -1 || normalizeRole_(session.role) === ROLES.PRINCIPAL;
    });
    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function saveFee(sessionId, record, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var totalFee = Number(record.totalFee) || 0;
    var paidAmount = Number(record.paidAmount) || 0;
    var dueAmount = Math.max(0, totalFee - paidAmount);

    var row = {
      USN: record.usn,
      Year: record.year,
      Semester: record.semester,
      Total_Fee: totalFee,
      Paid_Amount: paidAmount,
      Due_Amount: dueAmount,
      Payment_Date: record.paymentDate || '',
      Payment_Mode: record.paymentMode || ''
    };

    if (rowIndex) {
      var data = getSheetData_(SHEETS.FEE_DETAILS);
      var existing = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
      updateRow_(SHEETS.FEE_DETAILS, rowIndex, row);
      logAudit(sessionId, 'EDIT', SHEETS.FEE_DETAILS, rowIndex, existing, row);
    } else {
      var idx = appendRow_(SHEETS.FEE_DETAILS, row);
      logAudit(sessionId, 'ADD', SHEETS.FEE_DETAILS, idx, '', row);
    }
    updateStudentReport_(record.usn);
    return success_({ dueAmount: dueAmount }, 'Fee record saved');
  } catch (e) {
    return error_(e.message);
  }
}

function deleteFee(sessionId, rowIndex) {
  try {
    requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.FEE_DETAILS);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');
    logAudit(sessionId, 'DELETE', SHEETS.FEE_DETAILS, rowIndex, row, '');
    deleteRow_(SHEETS.FEE_DETAILS, rowIndex);
    updateStudentReport_(row.USN);
    return success_({}, 'Fee record deleted');
  } catch (e) {
    return error_(e.message);
  }
}

function getStudentReports(sessionId, params) {
  try {
    var session = requireSession_(sessionId);
    params = params || {};
    updateAllStudentReports_();
    var data = getSheetData_(SHEETS.STUDENT_REPORT);
    var usns = getScopedUSNs_(session);
    var filtered = data.rows.filter(function(r) {
      return usns.indexOf(String(r.USN).toUpperCase()) !== -1 || normalizeRole_(session.role) === ROLES.PRINCIPAL;
    });
    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function exportData(sessionId, module, params) {
  try {
    requireSession_(sessionId);
    params = params || {};
    var result;
    switch (module) {
      case 'rosters': result = getRosterRecords(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      case 'academics': result = getAcademicsRecords(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      case 'attendance': result = getAttendanceRecords(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      case 'fees': result = getFeeRecords(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      case 'reports': result = getStudentReports(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      case 'audit': result = getAuditLogs(sessionId, Object.assign({}, params, { pageSize: 10000 })); break;
      default: return error_('Invalid export module');
    }
    if (!result.success) return result;
    var csv = exportToCSV_(result.data.rows);
    return success_({ csv: csv });
  } catch (e) {
    return error_(e.message);
  }
}

function getSubjectsReadOnly(sessionId, params) {
  try {
    requireSession_(sessionId);
    params = params || {};
    var data = getSheetData_(SHEETS.SUBJECTS);
    var filtered = data.rows;
    if (params.department) {
      filtered = filtered.filter(function(s) {
        return String(s.Department) === String(params.department) ||
          String(s.Department).toLowerCase() === 'common';
      });
    }
    if (params.semester) {
      filtered = filtered.filter(function(s) { return String(s.Semester) === String(params.semester); });
    }
    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}
