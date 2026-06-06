package com.goattuna.api.models.dto.pagination;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.goattuna.api.enums.SortDirection;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SortDTO {
    private String field;
    private SortDirection sort;
}