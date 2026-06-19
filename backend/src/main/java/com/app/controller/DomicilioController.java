package com.app.controller;

import com.app.dto.request.DomicilioRequest;
import com.app.dto.response.DomicilioResponse;
import com.app.service.DomicilioService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class DomicilioController {

    private final DomicilioService domicilioService;

    @GetMapping("/domicilios/{id}")
    public ResponseEntity<DomicilioResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(domicilioService.findById(id));
    }

    @GetMapping("/personas/{id}/domicilios")
    public ResponseEntity<List<DomicilioResponse>> findByPersonaId(@PathVariable Long id) {
        return ResponseEntity.ok(domicilioService.findByPersonaId(id));
    }

    @PostMapping("/domicilios")
    public ResponseEntity<DomicilioResponse> create(@Valid @RequestBody DomicilioRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(domicilioService.create(request));
    }

    @PutMapping("/domicilios/{id}")
    public ResponseEntity<DomicilioResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody DomicilioRequest request
    ) {
        return ResponseEntity.ok(domicilioService.update(id, request));
    }

    @DeleteMapping("/domicilios/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        domicilioService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
