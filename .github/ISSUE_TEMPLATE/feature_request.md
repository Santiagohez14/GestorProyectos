name: Feature Request
description: Sugiere una nueva feature o mejora
title: "[FEATURE] "
labels: ["enhancement"]

body:
  - type: markdown
    attributes:
      value: |
        Gracias por sugerir una mejora. Completa el formulario de abajo.

  - type: textarea
    id: description
    attributes:
      label: Descripción de la Feature
      description: Describe la nueva feature que propones
    validations:
      required: true

  - type: textarea
    id: motivation
    attributes:
      label: ¿Por qué se necesita?
      description: Explica el problema que resuelve
    validations:
      required: true

  - type: textarea
    id: implementation
    attributes:
      label: Implementación Propuesta
      description: Cómo crees que debería implementarse?

  - type: textarea
    id: alternatives
    attributes:
      label: Alternativas Consideradas
      description: Otros enfoques que consideraste

  - type: textarea
    id: additional
    attributes:
      label: Contexto Adicional
      description: Cualquier otra información relevante
