/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.web.multipart.MultipartFile
 */
package com.goattuna.api.services;

import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;

public interface CloudinaryService {
    public void deleteFile(String var1) throws IOException;

    public String uploadFile(MultipartFile var1) throws IOException;
}
