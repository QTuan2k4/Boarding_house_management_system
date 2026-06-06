package com.goattuna.api.models.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.goattuna.api.common.constants.MessageConstant;
import com.goattuna.api.models.dto.pagination.PaginationDTO;
import com.goattuna.api.models.dto.pagination.SortDTO;

import java.util.List;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class BaseSearchDTO<T> {
    @Valid
    private PaginationDTO pagination;
    private List<SortDTO> sortedBy;
    @Size(max = 100, message = MessageConstant.KEY_WORD_TOO_LONG)
    private String searchedBy;
    private T filter;
}