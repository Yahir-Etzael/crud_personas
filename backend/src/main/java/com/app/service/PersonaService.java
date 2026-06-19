package com.app.service;

import com.app.dto.request.PersonaRequest;
import com.app.dto.response.PersonaResponse;
import com.app.entity.Persona;
import com.app.exception.BusinessException;
import com.app.exception.ResourceNotFoundException;
import com.app.repository.PersonaRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PersonaService {

    private final PersonaRepository personaRepository;

    @Transactional(readOnly = true)
    public List<PersonaResponse> findAll() {
        return personaRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PersonaResponse findById(Long id) {
        return toResponse(findEntityById(id));
    }

    @Transactional
    public PersonaResponse create(PersonaRequest request) {
        validateUniqueFields(request.getCurp(), request.getRfc(), null);

        Persona persona = new Persona();
        applyRequest(persona, request);
        return toResponse(personaRepository.save(persona));
    }

    @Transactional
    public PersonaResponse update(Long id, PersonaRequest request) {
        Persona persona = findEntityById(id);
        validateUniqueFields(request.getCurp(), request.getRfc(), id);

        applyRequest(persona, request);
        return toResponse(personaRepository.save(persona));
    }

    @Transactional
    public void delete(Long id) {
        Persona persona = findEntityById(id);
        personaRepository.delete(persona);
    }

    @Transactional(readOnly = true)
    public Persona findEntityById(Long id) {
        return personaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe la persona con id " + id));
    }

    private void validateUniqueFields(String curp, String rfc, Long id) {
        boolean curpExists = id == null
                ? personaRepository.existsByCurp(curp)
                : personaRepository.existsByCurpAndIdNot(curp, id);
        boolean rfcExists = id == null
                ? personaRepository.existsByRfc(rfc)
                : personaRepository.existsByRfcAndIdNot(rfc, id);

        if (curpExists) {
            throw new BusinessException("Ya existe una persona con la CURP indicada");
        }
        if (rfcExists) {
            throw new BusinessException("Ya existe una persona con el RFC indicado");
        }
    }

    private void applyRequest(Persona persona, PersonaRequest request) {
        persona.setNombre(request.getNombre());
        persona.setApellidoPaterno(request.getApellidoPaterno());
        persona.setApellidoMaterno(request.getApellidoMaterno());
        persona.setCurp(request.getCurp());
        persona.setRfc(request.getRfc());
        persona.setFechaNacimiento(request.getFechaNacimiento());
        persona.setCorreoElectronico(request.getCorreoElectronico());
        persona.setTelefono(request.getTelefono());
    }

    private PersonaResponse toResponse(Persona persona) {
        return PersonaResponse.builder()
                .id(persona.getId())
                .nombre(persona.getNombre())
                .apellidoPaterno(persona.getApellidoPaterno())
                .apellidoMaterno(persona.getApellidoMaterno())
                .curp(persona.getCurp())
                .rfc(persona.getRfc())
                .fechaNacimiento(persona.getFechaNacimiento())
                .correoElectronico(persona.getCorreoElectronico())
                .telefono(persona.getTelefono())
                .build();
    }
}
