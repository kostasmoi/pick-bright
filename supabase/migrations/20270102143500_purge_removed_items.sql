-- A removed product leaves only its barcode behind, so the person's other phones remove it too. After 30 days that goes as well.
create extension if not exists pg_cron with schema pg_catalog;
select cron.schedule('purge-removed-items', '17 3 * * *', $$delete from public.items where gone and at < now() - interval '30 days'$$);
