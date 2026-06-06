/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.stereotype.Service
 *  org.springframework.web.multipart.MultipartFile
 *  com.goattuna.api.enums.ErrorCode
 *  com.goattuna.api.exceptions.AppException
 */
package com.goattuna.api.services.implement;

import java.io.IOException;
import lombok.Generated;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.services.CloudinaryService;
import com.goattuna.api.services.ImageService;

@Service
public class ImageServiceImpl
implements ImageService {
    private final CloudinaryService cloudinaryService;

    @Override
    public String imagePath(MultipartFile multipartFile) {
        if (multipartFile != null) {
            if (this.isValidSuffixImage(multipartFile)) {
                try {
                    return this.cloudinaryService.uploadFile(multipartFile);
                }
                catch (IOException e) {
                    throw new AppException(ErrorCode.UPLOAD_FAILED);
                }
            }
            throw new AppException(ErrorCode.INVALID_IMAGE_FORMAT);
        }
        return "";
    }

    @Override
    public boolean isValidSuffixImage(MultipartFile file) {
        String imagePath = file.getOriginalFilename();
        if (imagePath == null) {
            return false;
        }
        return imagePath.endsWith(".png") || imagePath.endsWith(".jpeg") || imagePath.endsWith(".jpg");
    }

    @Override
    public boolean deleteImage(String imageId) {
        if (imageId == null || imageId.trim().isEmpty()) {
            return true;
        }
        try {
            this.cloudinaryService.deleteFile(imageId);
            return true;
        }
        catch (IOException e) {
            throw new AppException(ErrorCode.IMAGE_DELETE_FAILED);
        }
    }

    @Generated
    public ImageServiceImpl(CloudinaryService cloudinaryService) {
        this.cloudinaryService = cloudinaryService;
    }
}
