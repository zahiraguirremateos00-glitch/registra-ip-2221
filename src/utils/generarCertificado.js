// =====================================================================
// Certificado de Registro de Autoría (PDF) — REGISTRA-IP · Práctica 4
// Maquetado basado en docs/boceto-certificado.png
// Hoja A4 horizontal: 297 x 210 mm. Todas las medidas están en mm.
//
// Jerarquía visual (orden de lectura):
//   1. Título            30 pt  serif negrita
//   2. Nombre de la obra 24 pt  serif negrita cursiva
//   3. Autor             20 pt  sans negrita
//   4. Folio             18 pt  sans negrita
//   5. Código QR         38 mm
//   6. Registrado por    11 pt  sans negrita
//   Cuerpo 12 pt, etiquetas 9 pt.
//
// Blanco y negro: el texto es casi negro; el color #602221 solo se usa en
// marcos y líneas, así que ninguna información depende del color.
// =====================================================================
import { jsPDF } from 'jspdf'
import QRCode from 'qrcode'
import { formatearFecha } from './obras.js'

export const REGISTRADO_POR = 'Zahir Aguirre Mateos'

const ANCHO = 297
const CENTRO = ANCHO / 2
const PRIMARIO = [96, 34, 33] // #602221
const TEXTO = [31, 26, 26] // #1F1A1A
const SUAVE = [92, 83, 82] // #5C5352

// Escribe texto centrado reduciendo el tamaño si no cabe en el ancho máximo
function textoCentrado(doc, texto, y, { tam, min = tam, anchoMax = 230 }) {
  let t = tam
  doc.setFontSize(t)
  while (doc.getTextWidth(texto) > anchoMax && t > min) {
    t -= 1
    doc.setFontSize(t)
  }
  const lineas = doc.splitTextToSize(texto, anchoMax)
  doc.text(lineas.slice(0, 2), CENTRO, y, { align: 'center' })
}

// Centra texto con espaciado entre letras (jsPDF no lo incluye al centrar con align)
function textoEspaciadoCentrado(doc, texto, y, charSpace) {
  const ancho = doc.getTextWidth(texto) + charSpace * (texto.length - 1)
  doc.text(texto, CENTRO - ancho / 2, y, { charSpace })
}

function etiqueta(doc, texto, x, y) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(...SUAVE)
  doc.text(texto, x, y, { charSpace: 0.8 })
}

// QR con el folio. Negro sobre blanco (máximo contraste para la cámara)
// y corrección de errores "M" para que se lea aunque la impresión no sea perfecta.
function generarQR(folio) {
  return QRCode.toDataURL(folio, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 300,
    color: { dark: '#000000', light: '#FFFFFF' },
  })
}

export async function generarCertificado(obra) {
  const qr = await generarQR(obra.folio)
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true })
  doc.setProperties({
    title: `Certificado ${obra.folio}`,
    subject: 'Certificado de Registro de Autoría',
    author: REGISTRADO_POR,
    creator: 'REGISTRA-IP',
  })

  // ---- Marcos (márgenes de 10 y 14 mm) ----
  doc.setDrawColor(...PRIMARIO)
  doc.setLineWidth(1.2)
  doc.rect(10, 10, 277, 190)
  doc.setLineWidth(0.3)
  doc.rect(14, 14, 269, 182)

  // ---- Encabezado ----
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(...PRIMARIO)
  textoEspaciadoCentrado(doc, 'REGISTRA-IP  ·  REGISTRO Y VERIFICACIÓN DE AUTORÍA', 29, 0.6)

  // ---- 1. Título ----
  doc.setFont('times', 'bold')
  doc.setTextColor(...TEXTO)
  textoCentrado(doc, 'Certificado de Registro de Autoría', 47, { tam: 30 })

  doc.setLineWidth(0.8)
  doc.line(CENTRO - 30, 56, CENTRO + 30, 56)

  // ---- Cuerpo ----
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.text('Se hace constar que la obra', CENTRO, 71, { align: 'center' })

  // ---- 2. Nombre de la obra ----
  doc.setFont('times', 'bolditalic')
  textoCentrado(doc, `“${obra.titulo}”`, 86, { tam: 24, min: 16 })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.text(`de la categoría ${obra.categoria}, fue registrada a nombre de`, CENTRO, 99, {
    align: 'center',
  })

  // ---- 3. Autor ----
  doc.setFont('helvetica', 'bold')
  textoCentrado(doc, obra.autor, 113, { tam: 20, min: 14 })

  // ---- 4. Folio y fecha (columna izquierda) ----
  doc.setLineWidth(1.5)
  doc.line(24, 141, 24, 175)
  etiqueta(doc, 'FOLIO', 28, 146)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.setTextColor(...TEXTO)
  doc.text(obra.folio, 28, 155)
  etiqueta(doc, 'FECHA DE REGISTRO', 28, 165)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.setTextColor(...TEXTO)
  doc.text(formatearFecha(obra.fechaRegistro), 28, 172)

  // ---- 6. Registrado por (centro) ----
  doc.setLineWidth(0.4)
  doc.line(CENTRO - 35.5, 170, CENTRO + 35.5, 170)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.text(`Registrado por: ${REGISTRADO_POR}`, CENTRO, 177, { align: 'center' })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...SUAVE)
  doc.text('REGISTRA-IP  ·  UPIICSA IPN', CENTRO, 183, { align: 'center' })

  // ---- 5. Código QR (columna derecha) ----
  doc.addImage(qr, 'PNG', 231, 132, 38, 38, `qr-${obra.folio}`, 'FAST')
  doc.setFontSize(8)
  doc.text('Escanea para verificar el folio', 250, 176, { align: 'center' })

  return doc
}

export async function descargarCertificado(obra) {
  const doc = await generarCertificado(obra)
  doc.save(`certificado-${obra.folio}.pdf`)
}
