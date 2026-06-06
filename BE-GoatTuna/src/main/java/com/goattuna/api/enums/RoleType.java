package com.goattuna.api.enums;

public enum RoleType {
    ADMIN("admin"),
    USER("user");

    private final String value;

    RoleType(String value) {
        this.value = value;
    }
}