package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SuiWalletRequest {
    private Long userId;
    private String suiAddress;
}
