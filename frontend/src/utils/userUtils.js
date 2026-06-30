export const normalizeUserName = (value = '') => value.trim().toLowerCase();

export const isOwner = (currentUser, uploadedBy) =>
  normalizeUserName(currentUser) !== '' &&
  normalizeUserName(currentUser) === normalizeUserName(uploadedBy);
