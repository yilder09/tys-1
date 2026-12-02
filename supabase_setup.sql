-- ====================================================================
-- SCRIPT DE CREACIÓN Y CARGA OFICIAL DE PRODUCTOS PARA TORTAS Y SNAK'S
-- Copia y pega este script en el "SQL Editor" de tu proyecto en Supabase
-- ====================================================================

-- 1. Crear la tabla de productos si no existe
CREATE TABLE IF NOT EXISTS public.productos (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  precio NUMERIC DEFAULT 0,
  categoria TEXT NOT NULL CHECK (categoria IN ('tortas', 'individual', 'dulces')),
  imagen TEXT NOT NULL,
  disponible BOOLEAN DEFAULT TRUE,
  destacado BOOLEAN DEFAULT FALSE,
  porciones TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Habilitar seguridad de nivel de fila (RLS)
ALTER TABLE public.productos ENABLE ROW LEVEL SECURITY;

-- 3. Crear políticas para lectura pública y escritura
DROP POLICY IF EXISTS "Lectura publica de productos" ON public.productos;
CREATE POLICY "Lectura publica de productos" 
ON public.productos FOR SELECT 
TO public 
USING (true);

DROP POLICY IF EXISTS "Escritura de productos" ON public.productos;
CREATE POLICY "Escritura de productos" 
ON public.productos FOR ALL 
TO public 
USING (true) 
WITH CHECK (true);

-- 4. Limpiar catálogo anterior e insertar los 5 productos oficiales de Tortas y Snak's
DELETE FROM public.productos;

INSERT INTO public.productos (id, nombre, descripcion, precio, categoria, imagen, disponible, destacado, porciones)
VALUES
('brazo-reina-14', 'Brazo de Reina', 'Suave bizcocho enrollado artesanalmente con relleno tradicional y cobertura dulce tradicional, listo para exhibición y distribución tienda a tienda.', 0, 'individual', '/productos/brazo-de-reina.jpg', true, true, 'x 14 und'),
('torta-queso-12', 'Torta de Queso', 'Cremosa y esponjosa torta de queso horneada con textura suave, ideal para vitrina de panaderías, cafeterías y tiendas.', 0, 'tortas', '/productos/torta-de-queso.jpg', true, true, 'x 12 und'),
('torta-decorada-14', 'Torta Decorada', 'Torta artesanal cubierta con arequipe brillante y toppings surtidos de chocolate, grageas, galleta y maní triturado.', 0, 'tortas', '/productos/torta-decorada.jpg', true, true, 'x 14 und'),
('mantecada-10-16', 'Mantecada', 'Mantecada tradicional colombiana de miga dorada, suave y aromática, horneada diariamente para distribución tienda a tienda.', 0, 'individual', '/productos/mantecada.jpg', true, true, 'x 10 o x 16 und'),
('torta-vainilla-12', 'Torta de Vainilla', 'Clásica torta esponjosa de vainilla con corteza dorada, perfecta para porcionar en mostrador, cafeterías y eventos.', 0, 'tortas', '/productos/torta-de-vainilla.jpg', true, true, 'x 12 und');
