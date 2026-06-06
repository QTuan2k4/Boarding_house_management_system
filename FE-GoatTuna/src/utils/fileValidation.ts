export const validateAvatarFile = (file: File): string | null => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    return 'Only JPG, PNG, or WEBP images are allowed';
  }
  if (file.size > maxSize) {
    return 'File size must be less than 5MB';
  }
  return null;
};
