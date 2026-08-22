/**
 * SIDSS - Attendance Module
 */

function getAttendanceRecords(sessionId, params) {
  try {
    var session = requireSession_(sessionId);
    params = params || {};
    var data = getSheetData_(SHEETS.ATTENDANCE);
    var usns = getScopedUSNs_(session);
    var filtered = data.rows.filter(function(r) {
      return usns.indexOf(String(r.USN).toUpperCase()) !== -1;
    });

    if (params.month) {
      filtered = filtered.filter(function(r) { return String(r.Month) === String(params.month); });
    }
    if (params.subjectCode) {
      filtered = filtered.filter(function(r) { return String(r.Subject_Code) === String(params.subjectCode); });
    }

    var result = paginate_(filtered, params.page, params.pageSize, params.search, params.sortField, params.sortDir);
    return success_(result);
  } catch (e) {
    return error_(e.message);
  }
}

function getScopedUSNs_(session) {
  var rosterData = getSheetData_(SHEETS.ROSTERS);
  var students = filterByScope_(session, rosterData.rows);
  return students.map(function(s) { return String(s.USN).toUpperCase(); });
}

function saveWeeklyAttendance(sessionId, attendanceData) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);

    var year = attendanceData.year;
    var semester = attendanceData.semester;
    var section = attendanceData.section;
    var subjectCode = attendanceData.subjectCode;
    var workingDays = Number(attendanceData.workingDays) || 0;
    var month = attendanceData.month || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM');
    var entries = attendanceData.entries || [];

    if (workingDays <= 0) return error_('Working days must be greater than 0');

    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var deptStudents = filterByScope_(session, rosterData.rows).filter(function(s) {
      return String(s.Year) === String(year) &&
        String(s.Section).toUpperCase() === String(section).toUpperCase();
    });

    var saved = 0;
    entries.forEach(function(entry) {
      var usn = entry.usn;
      var presentDays = Math.min(workingDays, Math.max(0, Number(entry.presentDays) || 0));
      var percentage = Math.round((presentDays / workingDays) * 10000) / 100;

      var student = deptStudents.find(function(s) {
        return String(s.USN).toUpperCase() === String(usn).toUpperCase();
      });
      if (!student) return;

      var attData = getSheetData_(SHEETS.ATTENDANCE);
      var existing = attData.rows.find(function(r) {
        return String(r.USN).toUpperCase() === String(usn).toUpperCase() &&
          String(r.Subject_Code) === String(subjectCode) &&
          String(r.Month) === String(month);
      });

      var attRow = {
        USN: usn,
        Month: month,
        Subject_Code: subjectCode,
        Days_Present: presentDays,
        Total_Days: workingDays,
        Percentage: percentage,
        Date_Added: new Date()
      };

      if (existing) {
        var before = Object.assign({}, existing);
        updateRow_(SHEETS.ATTENDANCE, existing._rowIndex, attRow);
        logAudit(sessionId, 'EDIT', SHEETS.ATTENDANCE, existing._rowIndex, before, attRow);
      } else {
        var rowIdx = appendRow_(SHEETS.ATTENDANCE, attRow);
        logAudit(sessionId, 'ADD', SHEETS.ATTENDANCE, rowIdx, '', attRow);
      }
      updateStudentReport_(usn);
      saved++;
    });

    return success_({ saved: saved }, 'Attendance saved for ' + saved + ' students');
  } catch (e) {
    return error_(e.message);
  }
}

function getAttendanceEntryForm(sessionId, year, semester, section, subjectCode) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var students = filterByScope_(session, rosterData.rows).filter(function(s) {
      return String(s.Year) === String(year) &&
        String(s.Section).toUpperCase() === String(section).toUpperCase();
    }).sort(function(a, b) { return String(a.USN).localeCompare(String(b.USN)); });

    var month = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM');
    var attData = getSheetData_(SHEETS.ATTENDANCE);
    var existing = {};
    attData.rows.forEach(function(r) {
      if (String(r.Subject_Code) === String(subjectCode) && String(r.Month) === month) {
        existing[String(r.USN).toUpperCase()] = r;
      }
    });

    var formData = students.map(function(s) {
      var ex = existing[String(s.USN).toUpperCase()];
      return {
        usn: s.USN,
        name: s.Name,
        presentDays: ex ? ex.Days_Present : 0,
        totalDays: ex ? ex.Total_Days : 0
      };
    });

    return success_({ students: formData, month: month });
  } catch (e) {
    return error_(e.message);
  }
}

function deleteAttendance(sessionId, rowIndex) {
  try {
    var session = requireRole_(sessionId, [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL]);
    var data = getSheetData_(SHEETS.ATTENDANCE);
    var row = data.rows.find(function(r) { return r._rowIndex === rowIndex; });
    if (!row) return error_('Record not found');
    logAudit(sessionId, 'DELETE', SHEETS.ATTENDANCE, rowIndex, row, '');
    deleteRow_(SHEETS.ATTENDANCE, rowIndex);
    updateStudentReport_(row.USN);
    return success_({}, 'Attendance record deleted');
  } catch (e) {
    return error_(e.message);
  }
}
