const APPLICATION_URL = "http://localhost:3000"; // DEVELOPMENT
// const APPLICATION_URL = "http://localhost:3000"; // DEVELOPMENT

// *************************************************************************************
export const UrlUsers = `${APPLICATION_URL}/api/v1/user`;
export const UrlAdmin = `${APPLICATION_URL}/api/v1/user/users`;
export const UrlLeave = `${APPLICATION_URL}/api/v1/leave`;

export const UrlLeaveTypes = `${APPLICATION_URL}/api/v1/leave-types`;
export const UrlLeaveBalance = `${APPLICATION_URL}/api/v1/leave-balance`;
export const UrlClock = `${APPLICATION_URL}/api/v1/clock`;
export const UrlSettings = `${APPLICATION_URL}/api/v1/settings`;
export const UrlLeavesCalendar = `${APPLICATION_URL}/api/v1/leave/calendar`;
export const UrlPublicHolidays = `${APPLICATION_URL}/api/v1/holiday`;

// departments

export const URLDepartments = `${APPLICATION_URL}/api/v1/departments`;

// directory
export const URL_AllUsers = `${APPLICATION_URL}/api/v1/directory/users`;

// License
export const UrlLicense = `${APPLICATION_URL}/api/v1/license`;
export const UrlLicenseById = (id: string) =>
  `${APPLICATION_URL}/api/v1/license/${id}`;
export const UrlLicenseDisable = (id: string) =>
  `${APPLICATION_URL}/api/v1/license/${id}/disable`;
export const UrlLicenseEnable = (id: string) =>
  `${APPLICATION_URL}/api/v1/license/${id}/enable`;
