/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.cloudinary.Cloudinary
 *  com.cloudinary.utils.ObjectUtils
 *  lombok.Generated
 *  org.springframework.stereotype.Service
 *  org.springframework.web.multipart.MultipartFile
 */
package com.goattuna.api.services.implement;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import java.io.IOException;
import java.util.Map;
import lombok.Generated;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.goattuna.api.services.CloudinaryService;

@Service
public class CloudinaryServiceImpl
implements CloudinaryService {
    private final Cloudinary cloudinary;

    @Override
    public void deleteFile(String fileId) throws IOException {
        this.cloudinary.uploader().destroy(fileId, ObjectUtils.emptyMap());
    }

    @Override
    public String uploadFile(MultipartFile file) throws IOException {
        Map filePath = this.cloudinary.uploader().upload(file.getBytes(), ObjectUtils.emptyMap());
        return filePath.get("url").toString();
    }

    @Generated
    public CloudinaryServiceImpl(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }
}
