/****************************************************************************************
 * PMFME CALCULATOR - GOOGLE SHEETS INTEGRATION
 * Special Edition for Khadhya Khurak 2026 & Keyur Food Solutions (PMFME Gujarat)
 ****************************************************************************************/

const CONFIG = {
  ADMIN_EMAIL: "aaranpatel2904@gmail.com",
  SPREADSHEET_NAME: "PMFME Calculator - Applicant Leads (Khadhya Khurak 2026)",
  SHEET_NAME: "Leads"
};

/****************************************************
 * 1. AUTOMATIC SETUP & TAB CLEANUP FUNCTION
 * Run this function once in Apps Script editor to create 
 * the spreadsheet, format headers, and ensure 'Leads' is
 * the primary/only tab (deleting the default blank 'Sheet1').
 ****************************************************/
function setupSheet() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty("PMFME_SPREADSHEET_ID");
  let spreadsheet;

  if (spreadsheetId) {
    try {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } catch (e) {
      spreadsheet = null;
    }
  }

  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
    spreadsheetId = spreadsheet.getId();
    properties.setProperty("PMFME_SPREADSHEET_ID", spreadsheetId);
  }

  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    // If Sheet1 exists and is empty, rename it to Leads directly
    const defaultSheet = spreadsheet.getSheetByName("Sheet1");
    if (defaultSheet && defaultSheet.getLastRow() === 0) {
      defaultSheet.setName(CONFIG.SHEET_NAME);
      sheet = defaultSheet;
    } else {
      sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    }
  }

  // Format headers if sheet is newly created
  if (sheet.getLastRow() === 0) {
    const headers = [
      "Timestamp",
      "Applicant Name",
      "WhatsApp Number",
      "District",
      "Food Industry / Product",
      "Enterprise Type",
      "Machinery Cost (₹)",
      "Indicative Subsidy (₹)",
      "Beneficiary Contribution (₹)",
      "Illustrative Bank Finance (₹)",
      "Expected Monthly EMI (₹)",
      "Assumed Interest Rate",
      "Assumed Tenure",
      "Source",
      "Notes / Comments"
    ];

    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    
    // Header styling
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange
      .setBackground("#101c2c")
      .setFontColor("#ffffff")
      .setFontWeight("bold")
      .setFontFamily("Arial")
      .setFontSize(10)
      .setHorizontalAlignment("center");
      
    sheet.setRowHeight(1, 36);
    sheet.autoResizeColumns(1, headers.length);
  }

  // Remove default empty "Sheet1" if it exists alongside "Leads"
  // This solves the issue where Google Sheets opens a blank tab!
  const allSheets = spreadsheet.getSheets();
  for (let i = 0; i < allSheets.length; i++) {
    const s = allSheets[i];
    if (s.getName() === "Sheet1" && s.getLastRow() === 0 && allSheets.length > 1) {
      try {
        spreadsheet.deleteSheet(s);
        Logger.log("Deleted empty default Sheet1 so 'Leads' opens by default.");
      } catch (err) {
        Logger.log("Note on Sheet1: " + err.message);
      }
    }
  }

  // Move Leads tab to position 1 and set active
  try {
    spreadsheet.setActiveSheet(sheet);
    spreadsheet.moveActiveSheet(1);
  } catch (err) {}

  // Share spreadsheet with administrator email
  if (CONFIG.ADMIN_EMAIL) {
    try {
      DriveApp.getFileById(spreadsheetId).addEditor(CONFIG.ADMIN_EMAIL);
      Logger.log("Spreadsheet shared with: " + CONFIG.ADMIN_EMAIL);
    } catch (err) {
      Logger.log("Sharing notice: " + err.message);
    }
  }

  const directUrl = spreadsheet.getUrl() + "#gid=" + sheet.getSheetId();
  Logger.log("✅ Google Sheet Direct Leads URL: " + directUrl);
  return directUrl;
}

/****************************************************
 * 2. ONE-CLICK TAB CLEANER (fixSheetTabs)
 * If your spreadsheet still shows a blank 'Sheet1' tab,
 * select this function in the top bar of Apps Script and
 * click 'Run'. It safely deletes 'Sheet1' and makes 'Leads'
 * the primary tab.
 ****************************************************/
function fixSheetTabs() {
  const id = PropertiesService.getScriptProperties().getProperty("PMFME_SPREADSHEET_ID");
  if (!id) {
    Logger.log("Spreadsheet not initialized. Please run setupSheet() first.");
    return;
  }
  const ss = SpreadsheetApp.openById(id);
  const leadsSheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!leadsSheet) {
    Logger.log("Leads tab not found. Run setupSheet() first.");
    return;
  }

  const sheets = ss.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    const s = sheets[i];
    if (s.getName() === "Sheet1" && s.getLastRow() === 0 && sheets.length > 1) {
      ss.deleteSheet(s);
      Logger.log("✅ Deleted empty Sheet1 successfully!");
    }
  }

  ss.setActiveSheet(leadsSheet);
  try { ss.moveActiveSheet(1); } catch(e){}

  const directUrl = ss.getUrl() + "#gid=" + leadsSheet.getSheetId();
  Logger.log("✅ Ready! Your records are on the 'Leads' tab: " + directUrl);
  return directUrl;
}

/****************************************************
 * 3. RECEIVE SUBMISSION FROM CALCULATOR (doPost)
 ****************************************************/
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("No submitted data received.");
    }

    const data = JSON.parse(e.postData.contents);
    validateData(data);

    let spreadsheetId = PropertiesService.getScriptProperties().getProperty("PMFME_SPREADSHEET_ID");
    
    // Auto-setup if not already run
    if (!spreadsheetId) {
      setupSheet();
      spreadsheetId = PropertiesService.getScriptProperties().getProperty("PMFME_SPREADSHEET_ID");
    }

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    }

    const timestamp = new Date();
    const formattedDate = Utilities.formatDate(timestamp, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");

    const row = [
      formattedDate,
      safeCell(data.name),
      "'" + String(data.phone || "").trim(),
      safeCell(data.district),
      safeCell(data.product || "Food Processing"),
      safeCell(data.enterpriseType || "New Micro Unit"),
      Number(data.machineryCost || 0),
      Number(data.subsidy || 0),
      Number(data.contribution || 0),
      Number(data.bankFinance || 0),
      Number(data.emi || 0),
      Number(data.interestRate || 11) + "% p.a.",
      Number(data.tenureYears || 3) + " Years",
      safeCell(data.source || "Khadhya Khurak 2026 - PMFME Calculator"),
      safeCell(data.notes || "")
    ];

    const lock = LockService.getScriptLock();
    // Wait up to 15 seconds for concurrent locks
    lock.waitLock(15000);
    let lastRow = 0;
    try {
      sheet.appendRow(row);
      lastRow = sheet.getLastRow();
      
      // Format numeric columns with Indian Rupee formatting
      sheet.getRange(lastRow, 7, 1, 5).setNumberFormat("₹#,##,##0");
      sheet.getRange(lastRow, 1, 1, sheet.getLastColumn()).setVerticalAlignment("middle");
    } finally {
      lock.releaseLock();
    }

    const directUrl = spreadsheet.getUrl() + "#gid=" + sheet.getSheetId();

    return response({
      success: true,
      message: "Applicant calculation recorded successfully.",
      timestamp: formattedDate,
      sheetUrl: directUrl,
      rowNumber: lastRow
    });

  } catch (error) {
    console.error("Error in doPost:", error);
    return response({
      success: false,
      message: error.message
    });
  }
}

/****************************************************
 * 4. GET REQUEST (HEALTH CHECK & LIVE LEADS FEED)
 ****************************************************/
function doGet(e) {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty("PMFME_SPREADSHEET_ID");
  let sheetUrl = "";
  let gid = 0;
  let totalCount = 0;
  let leads = [];

  if (spreadsheetId) {
    try {
      const ss = SpreadsheetApp.openById(spreadsheetId);
      const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
      if (sheet) {
        gid = sheet.getSheetId();
        sheetUrl = ss.getUrl() + "#gid=" + gid;
        const lastRow = sheet.getLastRow();
        totalCount = Math.max(0, lastRow - 1);

        const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "";
        if (action === "getLeads" || action === "recent") {
          const numRowsToFetch = Math.min(25, totalCount);
          if (numRowsToFetch > 0) {
            const startRow = lastRow - numRowsToFetch + 1;
            const values = sheet.getRange(startRow, 1, numRowsToFetch, 14).getValues();
            for (let r = values.length - 1; r >= 0; r--) {
              leads.push({
                timestamp: values[r][0],
                name: values[r][1],
                phone: values[r][2],
                district: values[r][3],
                product: values[r][4],
                enterpriseType: values[r][5],
                machineryCost: values[r][6],
                subsidy: values[r][7],
                contribution: values[r][8],
                bankFinance: values[r][9],
                emi: values[r][10],
                tenure: values[r][12]
              });
            }
          }
        }
      } else {
        sheetUrl = ss.getUrl();
      }
    } catch(err){}
  }

  return response({
    status: "active",
    service: "PMFME Calculator Leads Webhook",
    event: "Khadhya Khurak 2026",
    sheetConnected: !!spreadsheetId,
    sheetUrl: sheetUrl,
    gid: gid,
    totalLeads: totalCount,
    leads: leads
  });
}

/****************************************************
 * 5. VALIDATE INCOMING PAYLOAD
 ****************************************************/
function validateData(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid payload format.");
  }
  if (!String(data.name || "").trim()) {
    throw new Error("Applicant name is required.");
  }
  const phone = String(data.phone || "").trim();
  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    throw new Error("Invalid WhatsApp mobile number.");
  }
  if (!String(data.district || "").trim()) {
    throw new Error("District selection is required.");
  }

  const numericFields = [
    "machineryCost",
    "subsidy",
    "contribution",
    "bankFinance",
    "emi"
  ];

  numericFields.forEach(function(field) {
    const val = Number(data[field]);
    if (!Number.isFinite(val) || val < 0) {
      throw new Error("Invalid numeric value for: " + field);
    }
  });

  if (Number(data.machineryCost) <= 0) {
    throw new Error("Machinery cost must be greater than zero.");
  }
}

/****************************************************
 * 6. SANITIZE AGAINST CSV / FORMULA INJECTION
 ****************************************************/
function safeCell(value) {
  const text = String(value || "").trim();
  if (/^[=+\-@\t\r]/.test(text)) {
    return "'" + text;
  }
  return text;
}

/****************************************************
 * 7. FORMAT JSON RESPONSE
 ****************************************************/
function response(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/****************************************************
 * 8. LOG SPREADSHEET URL HELPER
 ****************************************************/
function showSpreadsheetUrl() {
  const id = PropertiesService.getScriptProperties().getProperty("PMFME_SPREADSHEET_ID");
  if (!id) {
    Logger.log("Spreadsheet not initialized. Please run setupSheet() first.");
    return;
  }
  const ss = SpreadsheetApp.openById(id);
  const leadsSheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const url = leadsSheet ? (ss.getUrl() + "#gid=" + leadsSheet.getSheetId()) : ss.getUrl();
  Logger.log("✅ Google Sheet URL: " + url);
  return url;
}
