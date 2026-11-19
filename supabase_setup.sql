-- ====================================================================
-- SCRIPT DE CREACIÓN Y CARGA INICIAL DE PRODUCTOS PARA TORTAS Y SNAK'S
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

-- 4. Insertar / Actualizar los 15 productos oficiales de Tortas y Snak's
INSERT INTO public.productos (id, nombre, descripcion, precio, categoria, imagen, disponible, destacado, porciones)
VALUES
  ('t1', 'Torta de Chocolate Belga', 'Capas de bizcocho húmedo de chocolate belga, rellena con ganache y crema de chocolate semiamargo.', 85000, 'tortas', 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5994?w=600&q=80', true, true, '12-15 porciones'),
  ('t2', 'Torta Tres Leches Tradicional', 'Esponjoso bizcocho empapado en el secreto de tres leches de la casa, coronado con crema chantilly y canela.', 70000, 'tortas', 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80', true, true, '10-12 porciones'),
  ('t3', 'Torta Genovesa de Frutos Rojos', 'Base suave y esponjosa humedecida en almíbar fino, rellena de compota de moras, fresas y arándanos frescos.', 90000, 'tortas', 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80', true, false, '12-14 porciones'),
  ('t4', 'Torta Maracuyá Especial', 'Equilibrio cítrico perfecto con crema pastelera de maracuyá natural y glaseado brillante.', 78000, 'tortas', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80', true, true, '10-12 porciones'),
  ('t5', 'Cheesecake de Frutos Rojos', 'Cremoso cheesecake horneado sobre base crujiente de galleta dorada y coulis artesanal de frutos del bosque.', 82000, 'tortas', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80', true, false, '10-12 porciones'),
  ('t6', 'Torta de Zanahoria con Nuez', 'Esponjosa masa especiada con canela y nueces crujientes, cubierta de suave frosting de queso crema.', 72000, 'tortas', 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80', true, false, '10-12 porciones'),
  ('i1', 'Ponqué Casero en Blíster (Individual)', 'Clásico ponqué esponjoso con toques de vainilla o naranja, empacado herméticamente para vitrina y mostrador.', 2500, 'individual', 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600&q=80', true, true, 'Paquete 80g'),
  ('i2', 'Torta Marmolada Individual', 'Mezcla perfecta de masa de vainilla y chocolate en porción sellada lista para el consumo de tienda.', 2800, 'individual', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80', true, true, 'Paquete 90g'),
  ('i3', 'Brownie Artesanal Melcochudo', 'Rico brownie de chocolate oscuro con textura fudgy melcochuda y nueces trituradas en empaque individual.', 3500, 'individual', 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80', true, true, 'Paquete 75g'),
  ('i4', 'Galletón de Avena y Pasas', 'Galleta rústica horneada a fuego lento con avena en hojuelas, pasas y un toque de canela.', 2200, 'individual', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80', true, false, 'Paquete 65g'),
  ('i5', 'Muffin de Vainilla con Chispas', 'Muffin esponjoso coronado con gotas de chocolate semiamargo, ideal para el café de la tarde.', 3000, 'individual', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80', true, false, 'Paquete 85g'),
  ('d1', 'Caja de Alfajores de Arequipe (x6)', 'Finas tapas de maicena que se deshacen en la boca, rellenas de abundante arequipe casero y coco rallado.', 22000, 'dulces', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80', true, true, 'Caja x6 unid.'),
  ('d2', 'Macarons Franceses Surtidos (x12)', 'Delicados bocados parisinos en sabores: pistacho, frambuesa, chocolate, limón y vainilla.', 48000, 'dulces', 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80', true, false, 'Caja x12 unid.'),
  ('d3', 'Box de Cupcakes Decorados (x6)', 'Cupcakes de red velvet y vainilla decorados con buttercream artesanal y sprinkles festivos.', 36000, 'dulces', 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&q=80', true, false, 'Caja x6 unid.'),
  ('d4', 'Donas Glaseadas Artesanales (x12)', 'Docena de donas esponjosas con cobertura de chocolate, glaseado clásico y frutos rojos.', 40000, 'dulces', 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&q=80', true, true, 'Caja x12 unid.')
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  precio = EXCLUDED.precio,
  categoria = EXCLUDED.categoria,
  imagen = EXCLUDED.imagen,
  disponible = EXCLUDED.disponible,
  destacado = EXCLUDED.destacado,
  porciones = EXCLUDED.porciones,
  updated_at = NOW();
