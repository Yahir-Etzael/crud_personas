package com.app.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DomicilioResponse {

    private Long id;
    private String calle;
    private String numeroExterior;
    private String numeroInterior;
    private String colonia;
    private String codigoPostal;
    private String municipio;
    private String estado;
    private Long personaId;
}
