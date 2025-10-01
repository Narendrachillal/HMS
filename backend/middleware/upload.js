import { upload } from '../config/aws.config.js';

export const uploadLabReport = upload.single('labReport');