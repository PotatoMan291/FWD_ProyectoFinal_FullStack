SELECT
    c.table_name AS tabla,
    c.ordinal_position AS posicion,
    c.column_name AS columna,
    CASE
        WHEN c.data_type = 'USER-DEFINED'
        THEN c.udt_name
        ELSE c.data_type
    END AS tipo_dato,
    c.character_maximum_length AS longitud,
    c.numeric_precision AS precision,
    c.numeric_scale AS escala,
    c.is_nullable AS permite_nulos,
    c.column_default AS valor_predeterminado,

    CASE WHEN EXISTS (
        SELECT 1
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
            ON tc.constraint_name = kcu.constraint_name
            AND tc.constraint_schema = kcu.constraint_schema
            AND tc.table_name = kcu.table_name
        WHERE tc.constraint_type = 'PRIMARY KEY'
        AND tc.table_schema = c.table_schema
        AND tc.table_name = c.table_name
        AND kcu.column_name = c.column_name
    )
    THEN 'Sí'
    ELSE 'No'
    END AS llave_primaria,

    CASE WHEN EXISTS (
        SELECT 1
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
            ON tc.constraint_name = kcu.constraint_name
            AND tc.constraint_schema = kcu.constraint_schema
            AND tc.table_name = kcu.table_name
        WHERE tc.constraint_type = 'FOREIGN KEY'
        AND tc.table_schema = c.table_schema
        AND tc.table_name = c.table_name
        AND kcu.column_name = c.column_name
    )
    THEN 'Sí'
    ELSE 'No'
    END AS llave_foranea

FROM information_schema.columns c

WHERE c.table_schema = 'public'

AND EXISTS (
    SELECT 1
    FROM information_schema.tables t
    WHERE t.table_schema = c.table_schema
    AND t.table_name = c.table_name
    AND t.table_type = 'BASE TABLE'
)

ORDER BY c.table_name, c.ordinal_position;