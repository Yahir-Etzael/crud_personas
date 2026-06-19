package com.app.service;

import com.app.dto.request.DomicilioRequest;
import com.app.dto.response.DomicilioResponse;
import com.app.entity.Domicilio;
import com.app.entity.Persona;
import com.app.exception.ResourceNotFoundException;
import com.app.repository.DomicilioRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DomicilioService {

    private final DomicilioRepository domicilioRepository;
    private final PersonaService personaService;

    @Transactional(readOnly = true)
    public DomicilioResponse findById(Long id) {
        return toResponse(findEntityById(id));
    }

    @Transactional(readOnly = true)
    public List<DomicilioResponse> findByPersonaId(Long personaId) {
        personaService.findEntityById(personaId);
        return domicilioRepository.findByPersonaIdOrderByIdAsc(personaId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public DomicilioResponse create(DomicilioRequest request) {
        Persona persona = personaService.findEntityById(request.getPersonaId());

        Domicilio domicilio = new Domicilio();
        applyRequest(domicilio, request, persona);
        return toResponse(domicilioRepository.save(domicilio));
    }

    @Transactional
    public DomicilioResponse update(Long id, DomicilioRequest request) {
        Domicilio domicilio = findEntityById(id);
        Persona persona = personaService.findEntityById(request.getPersonaId());

        applyRequest(domicilio, request, persona);
        return toResponse(domicilioRepository.save(domicilio));
    }

    @Transactional
    public void delete(Long id) {
        Domicilio domicilio = findEntityById(id);
        domicilioRepository.delete(domicilio);
    }

    private Domicilio findEntityById(Long id) {
        return domicilioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe el domicilio con id " + id));
    }

    private void applyRequest(Domicilio domicilio, DomicilioRequest request, Persona persona) {
        domicilio.setCalle(request.getCalle());
        domicilio.setNumeroExterior(request.getNumeroExterior());
        domicilio.setNumeroInterior(request.getNumeroInterior());
        domicilio.setColonia(request.getColonia());
        domicilio.setCodigoPostal(request.getCodigoPostal());
        domicilio.setMunicipio(request.getMunicipio());
        domicilio.setEstado(request.getEstado());
        domicilio.setPersona(persona);
    }

    private DomicilioResponse toResponse(Domicilio domicilio) {
        return DomicilioResponse.builder()
                .id(domicilio.getId())
                .calle(domicilio.getCalle())
                .numeroExterior(domicilio.getNumeroExterior())
                .numeroInterior(domicilio.getNumeroInterior())
                .colonia(domicilio.getColonia())
                .codigoPostal(domicilio.getCodigoPostal())
                .municipio(domicilio.getMunicipio())
                .estado(domicilio.getEstado())
                .personaId(domicilio.getPersona().getId())
                .build();
    }
}
