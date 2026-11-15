export const PHOTO_HOST = "photos.borisnezlobin.com";

export const photoHostUrl = (path = "/") => new URL(path, `https://${PHOTO_HOST}`).toString();
