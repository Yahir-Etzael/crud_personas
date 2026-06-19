package com.app.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DomicilioRequest {

    @NotBlank(message = "La calle es obligatoria")
    @Size(max = 150)
    private String calle;

    @NotBlank(message = "El numero exterior es obligatorio")
    @Size(max = 20)
    private String numeroExterior;

    @Size(max = 20)
    private String numeroInterior;

    @NotBlank(message = "La colonia es obligatoria")
    @Size(max = 120)
    private String colonia;

    @NotBlank(message = "El codigo postal es obligatorio")
    @Size(max = 10)
    private String codigoPostal;

    @NotBlank(message = "El municipio es obligatorio")
    @Size(max = 120)
    private String municipio;

    @NotBlank(message = "El estado es obligatorio")
    @Size(max = 120)
    private String estado;

    @NotNull(message = "La persona es obligatoria")
    private Long personaId;
}
