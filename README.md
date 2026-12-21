# Stickerazo · Descargas

Aquí se publican los instaladores de **Stickerazo**, la app para crear paquetes de stickers de WhatsApp y Telegram en lote: sin anuncios, sin cuentas y sin internet (solo lo usa para buscar y descargar sus actualizaciones).

**Página de la app:** https://max-power-7.github.io/stickerazo-descargas/

Este repositorio solo contiene las descargas (en [Releases](https://github.com/Max-Power-7/stickerazo-descargas/releases)); el código de la app se mantiene en otro repositorio.

## Qué descargar

| Archivo | Para | Cómo se usa |
|---|---|---|
| `stickerazo-<versión>.apk` | Android 8.0 o superior | Ábrelo en el teléfono y permite «instalar apps desconocidas» para la app con la que lo abriste. |
| `stickerazo-<versión>-windows.zip` | Windows 10 u 11 de 64 bits | Descomprímelo y abre `stickerazo.exe`. Si SmartScreen avisa (la app no está firmada): «Más información» → «Ejecutar de todas formas». |

Cada versión indica en sus notas la huella SHA-256 de los archivos, para comprobar que no se modificaron.

## Actualizaciones

Desde la 0.6.0 la app busca al abrirse si hay una versión nueva y se actualiza desde ahí mismo: lee el `version.json` del último Release de este repositorio (versión, novedades, tamaño y huella SHA-256 de cada archivo), descarga el archivo de tu sistema y solo lo instala si la huella coincide. No envía datos tuyos, y la búsqueda se puede apagar en Ajustes. Las versiones 0.5.0 y anteriores no tienen el actualizador: la 0.6.0 se instala a mano una vez.

## Créditos

Idea y desarrollo: **Jean Paul Luna Flores**. Hecho con **Claude Code · Claude Opus 5.5**.

WhatsApp y Telegram son marcas de sus dueños; Stickerazo no está afiliada a ellas.
