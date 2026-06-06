/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.data.domain.Page
 *  com.goattuna.api.models.dto.RoomDTO
 */
package com.goattuna.api.services;

import org.springframework.data.domain.Page;
import com.goattuna.api.models.dto.RoomDTO;

public interface IRoomService {
    public Page<RoomDTO> getRooms(String var1, String var2, int var3, int var4, String var5, String var6);

    public RoomDTO getRoomById(Long var1);

    public RoomDTO createRoom(RoomDTO var1);

    public RoomDTO updateRoom(Long var1, RoomDTO var2);

    public void deleteRoom(Long var1);
}
