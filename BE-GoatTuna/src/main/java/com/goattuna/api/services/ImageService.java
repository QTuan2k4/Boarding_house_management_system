/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.web.multipart.MultipartFile
 */
package com.goattuna.api.services;

import org.springframework.web.multipart.MultipartFile;

public interface ImageService {
    public String imagePath(MultipartFile var1);

    public boolean isValidSuffixImage(MultipartFile var1);

    public boolean deleteImage(String var1);
}
