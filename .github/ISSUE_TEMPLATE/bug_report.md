name: Bug Report
description: Reporta un bug que encontraste
title: "[BUG] "
labels: ["bug"]

body:
  - type: markdown
    attributes:
      value: |
        Gracias por reportar un bug. Completa el formulario de abajo para ayudarnos a entender el problema.

  - type: textarea
    id: description
    attributes:
      label: Descripción del Bug
      description: Describe el bug claramente
      placeholder: "El sistema hace X cuando debería hacer Y..."
    validations:
      required: true

  - type: textarea
    id: steps
    attributes:
      label: Pasos para Reproducir
      description: Lista exacta de pasos
      value: |
        1.
        2.
        3.
    validations:
      required: true

  - type: textarea
    id: expected
    attributes:
      label: Comportamiento Esperado
      description: ¿Qué debería pasar?
    validations:
      required: true

  - type: textarea
    id: actual
    attributes:
      label: Comportamiento Actual
      description: ¿Qué sucede en realidad?
    validations:
      required: true

  - type: dropdown
    id: os
    attributes:
      label: Sistema Operativo
      options:
        - macOS
        - Windows
        - Linux
        - Otro

  - type: textarea
    id: environment
    attributes:
      label: Información del Ambiente
      value: |
        - Python: 
        - Node: 
        - PostgreSQL: 
        - Navegador (si aplica): 
      description: Información sobre tu ambiente de desarrollo

  - type: textarea
    id: logs
    attributes:
      label: Logs o Error Messages
      description: Incluye cualquier error traceback o logs relevantes
      render: bash

  - type: textarea
    id: additional
    attributes:
      label: Contexto Adicional
      description: Cualquier otra información que ayude a reproducir o entender el bug
