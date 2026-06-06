package com.goattuna.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class DormManagementApplication {

	public static void main(String[] args) {
		SpringApplication.run(DormManagementApplication.class, args);
	}

}
