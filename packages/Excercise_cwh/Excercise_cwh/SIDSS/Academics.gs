/**
 * SIDSS - Academics Module
 */

function ensureAcademicsHeaders_() {
  var sheet = getSheet_(SHEETS.ACADEMICS);
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    .map(function(h) { return String(h).trim(); });
  var required = [
    'Internal_Marks', 'Lab_Assignment_Marks', 'External_Marks', 'Total_Marks',
    'Grade_Point', 'Entered_By', 'Entry_Date', 'Edit_Status', 'Approved_By', 'Approval_Date'
  ];
  var lastCol = headers.length;
  required.forEach(function(h) {
    if (headers.indexOf(h) === -1) {
      lastCol++;
      sheet.getRange(1, lastCol).setValue(h);
      headers.push(h);
    }
  });
}

function getSubjects(sessionId, department, semester) {
  try {
    requireSession_(sessionId);
    var data = getSheetData_(SHEETS.SUBJECTS);
    var filtered = data.rows.filter(function(s) {
      var deptMatch = !department || String(s.Department) === String(department) ||
        String(s.Department).toLowerCase() === 'common';
      var semMatch = !semester || String(s.Semester) === String(semester);
      return deptMatch && semMatch;
    });
    return success_({ subjects: filtered });
  } catch (e) {
    return error_(e.message);
  }
}

function getAcademicsRecords(sessionId, params) {
  try {
    var session = requireSession_(sessionId);
    params = params || {};
    ensureAcademicsHeaders_();
    var data = getSheetData_(SHEETS.ACADEMICS);
    var filtered = filterByScope_(session, data.rows);

    if (params.department) {
      filtered = filtered.filter(function(r) { return String(r.Department) === String(params.department); });
    }
    if (params.semester) {
      filtered = filtered.filter(function(r) { return String(r.Semester) === String(params.semester); });
    }
    if (params.usn) {
      filtered = filtered.filter(function(r) {
        return String(r.USN).toUpperCase().indexOf(String(params.usn).toUpperCase()) !== -1;
      });
    }

    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function getStudentsForMarksEntry(sessionId, year, semester, section, department) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var students = filterByScope_(session, rosterData.rows).filter(function(s) {
      return String(s.Year) === String(year) &&
        String(s.Section).toUpperCase() === String(section).toUpperCase() &&
        (!department || String(s.Department) === String(department));
    });
    return success_({ students: students });
  } catch (e) {
    return error_(e.message);
  }
}

function saveMarks(sessionId, marksData) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    ensureAcademicsHeaders_();

    var usn = marksData.usn;
    var subjectCode = marksData.subjectCode;
    var internal = Math.min(25, Math.max(0, Number(marksData.internalMarks) || 0));
    var lab = Math.min(25, Math.max(0, Number(marksData.labMarks) || 0));
    var external = Math.min(50, Math.max(0, Number(marksData.externalMarks) || 0));
    var total = internal + lab + external;
    var gradeInfo = calculateGrade_(total);

    if (!canAccessDepartment_(session, marksData.department)) {
      return error_('Access denied for this department');
    }

    var acadData = getSheetData_(SHEETS.ACADEMICS);
    var existing = acadData.rows.find(function(r) {
      return String(r.USN).toUpperCase() === String(usn).toUpperCase() &&
        String(r.Subject_Code) === String(subjectCode);
    });

    if (existing) {
      var editStatus = String(existing.Edit_Status || '').toLowerCase();
      if (editStatus === 'locked' || editStatus === '') {
        if (!isEditApproved_(usn, subjectCode)) {
          return error_('Marks are locked. Please request edit approval from HOD.');
        }
      }
      var before = Object.assign({}, existing);
      var updateObj = {
        Internal_Marks: internal,
        Lab_Assignment_Marks: lab,
        External_Marks: external,
        Total_Marks: total,
        Marks: total,
        Grade: gradeInfo.grade,
        Grade_Point: gradeInfo.gradePoint,
        Entered_By: session.email,
        Entry_Date: new Date(),
        Edit_Status: 'Locked',
        Approved_By: '',
        Approval_Date: ''
      };
      updateRow_(SHEETS.ACADEMICS, existing._rowIndex, updateObj);
      logAudit(sessionId, 'EDIT', SHEETS.ACADEMICS, existing._rowIndex, before, updateObj);
    } else {
      var subData = getSheetData_(SHEETS.SUBJECTS);
      var subject = subData.rows.find(function(s) { return String(s.Subject_Code) === String(subjectCode); });
      var newRow = {
        USN: usn,
        Subject_Code: subjectCode,
        Subject_Name: marksData.subjectName || (subject ? subject.Subject_Name : ''),
        Department: marksData.department,
        Semester: marksData.semester,
        Credits: marksData.credits || (subject ? subject.Credits : ''),
        Internal_Marks: internal,
        Lab_Assignment_Marks: lab,
        External_Marks: external,
        Total_Marks: total,
        Marks: total,
        Grade: gradeInfo.grade,
        Grade_Point: gradeInfo.gradePoint,
        Entered_By: session.email,
        Entry_Date: new Date(),
        Edit_Status: 'Locked',
        Approved_By: '',
        Approval_Date: ''
      };
      var rowIdx = appendRow_(SHEETS.ACADEMICS, newRow);
      logAudit(sessionId, 'ADD', SHEETS.ACADEMICS, rowIdx, '', newRow);
    }

    updateStudentReport_(usn);
    return success_({ total: total, grade: gradeInfo.grade, gradePoint: gradeInfo.gradePoint }, 'Marks saved successfully');
  } catch (e) {
    return error_(e.message);
  }
}

function requestMarksEdit(sessionId, usn, subjectCode) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN]);
    var acadData = getSheetData_(SHEETS.ACADEMICS);
    var existing = acadData.rows.find(function(r) {
      return String(r.USN).toUpperCase() === String(usn).toUpperCase() &&
        String(r.Subject_Code) === String(subjectCode);
    });
    if (!existing) return error_('Marks record not found');

    var requestData = {
      usn: usn,
      subjectCode: subjectCode,
      department: existing.Department,
      academicRowIndex: existing._rowIndex,
      requestedBy: session.email,
      requestDate: new Date().toISOString(),
      status: 'pending'
    };

    var rowIdx = appendRow_(SHEETS.AUDIT_LOG, {
      Timestamp: new Date(),
      'Actor Email': session.email,
      Action: 'EDIT_REQUEST',
      Sheet: SHEETS.ACADEMICS,
      Row: existing._rowIndex,
      Before: JSON.stringify(existing),
      After: JSON.stringify(requestData)
    });

    return success_({}, 'Edit request sent to HOD for approval');
  } catch (e) {
    return error_(e.message);
  }
}

function getMarksForStudent(sessionId, usn, subjectCode) {
  try {
    requireSession_(sessionId);
    var acadData = getSheetData_(SHEETS.ACADEMICS);
    var record = acadData.rows.find(function(r) {
      return String(r.USN).toUpperCase() === String(usn).toUpperCase() &&
        (!subjectCode || String(r.Subject_Code) === String(subjectCode));
    });
    return success_({ record: record || null });
  } catch (e) {
    return error_(e.message);
  }
}

function bulkSaveMarks(sessionId, entries) {
  try {
    var results = [];
    entries.forEach(function(entry) {
      var res = saveMarks(sessionId, entry);
      results.push({ usn: entry.usn, success: res.success, message: res.message });
    });
    return success_({ results: results });
  } catch (e) {
    return error_(e.message);
  }
}
