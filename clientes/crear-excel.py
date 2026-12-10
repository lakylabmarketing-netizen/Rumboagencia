# Crea la plantilla de Excel para ordenar los contactos del formulario «plan» de la web.
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.formatting.rule import FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation
import sys

COLS = [('Fecha', 18), ('Tipo', 24), ('Puntos', 9), ('Nombre', 22), ('Negocio', 24), ('Teléfono', 16), ('Correo', 28),
        ('Población', 16), ('Instagram', 18), ('Sector', 20), ('Facturación', 22), ('Decide', 26), ('Equipo', 16),
        ('Reseñas', 14), ('Inversión actual', 18), ('Presupuesto', 18), ('Agencia antes', 16), ('Objetivo', 26),
        ('Cuándo', 18), ('Estado', 18), ('Próximo paso', 30), ('Notas', 40)]
wb = Workbook()
ws = wb.active; ws.title = 'Contactos'
ws.append([c for c, _ in COLS])
for i, (_, w) in enumerate(COLS, 1):
    ws.column_dimensions[ws.cell(1, i).column_letter].width = w
    c = ws.cell(1, i); c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='0A0A0A')
    c.alignment = Alignment(vertical='center')
ws.row_dimensions[1].height = 24
ws.freeze_panes = 'D2'
ws.auto_filter.ref = f'A1:{ws.cell(1, len(COLS)).column_letter}1000'
for col in 'BCD':
    pass
rng = 'A2:V1000'
ws.conditional_formatting.add(rng, FormulaRule(formula=['LEFT($B2,1)="A"'], fill=PatternFill('solid', fgColor='C8F0C8')))
ws.conditional_formatting.add(rng, FormulaRule(formula=['LEFT($B2,1)="B"'], fill=PatternFill('solid', fgColor='FFF1B8')))
ws.conditional_formatting.add(rng, FormulaRule(formula=['LEFT($B2,1)="C"'], fill=PatternFill('solid', fgColor='EEEEEE')))
dv = DataValidation(type='list', formula1='"Nuevo,Llamado,Llamada hecha,Propuesta enviada,Cliente,No encaja"', allow_blank=True)
ws.add_data_validation(dv); dv.add('T2:T1000')

ay = wb.create_sheet('Cómo funciona')
txt = [
 ('Cómo ordenar los contactos de la web', True),
 ('', False),
 ('1. Cada persona que rellena el formulario de rumboagencia.info llega a Netlify (Forms → «plan»).', False),
 ('2. Allí pulsa «Download as CSV» y abre el archivo. Copia las filas y pégalas en la hoja «Contactos», respetando las columnas.', False),
 ('3. Ordena por la columna «Puntos» de mayor a menor. Las filas se colorean solas:', False),
 ('   Verde  = A · Llamar hoy: factura más de 200.000 €, decide y quiere empezar pronto.', False),
 ('   Amarillo = B · Llamar esta semana: factura más de 200.000 € pero con menos prisa o presupuesto.', False),
 ('   Gris   = C · Solo el kit: se lleva el regalo, pero ahora no es buen cliente para nosotros.', False),
 ('4. Apunta en «Estado» en qué punto está cada uno y en «Próximo paso» qué toca hacer.', False),
 ('', False),
 ('Cómo se calculan los puntos (máximo 100)', True),
 ('Facturación: menos de 100.000 € = 0 · 100–200.000 € = 10 · 200–500.000 € = 25 · más de 500.000 € = 30', False),
 ('Quién decide: el dueño = 15 · socio = 10 · trabaja allí = 0', False),
 ('Presupuesto al mes: menos de 300 € = 0 · 300–600 € = 10 · 600–1.200 € = 20 · más de 1.200 € = 25', False),
 ('Cuándo empezar: este mes = 20 · en 1–3 meses = 10 · solo mirando = 0', False),
 ('Reseñas en Google: menos de 200 = 5 · 200–500 o no lo sabe = 3 · más de 500 = 0 (cuantas menos, más nos necesita)', False),
 ('Inversión actual: nada = 0 · menos de 300 € = 3 · más de 300 € = 5', False),
 ('Tipo A: factura más de 200.000 € y 70 puntos o más. Tipo B: factura más de 200.000 € y 45 puntos o más. Resto: C.', False),
]
for t, b in txt:
    ay.append([t]); ay.cell(ay.max_row, 1).font = Font(bold=b, size=14 if b else 11)
ay.column_dimensions['A'].width = 120
wb.move_sheet(ay, offset=-1)
wb.active = 1
wb.save(sys.argv[1])
print('Excel creado:', sys.argv[1])
