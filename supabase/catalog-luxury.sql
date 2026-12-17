-- Luxury catalog refresh (product-only photos, no people). Run once in the LumOU DB SQL editor.
-- Images keep their old paths (ring1/ring3/neck2/ear1/brace1 now hold the new photos), so only the texts change here.
do $$
declare s text;
begin
  foreach s in array array['hanut_zahav', 'smadar'] loop
    execute format($f$
      update %1$I.products set name='טבעת אמרלד קבושון', metal='פלטינה', stone='אמרלד קולומביאני 5.42 קראט, יהלומי טריליון', price=68000, tag='מהדורה מוגבלת' where img='img/ring1.jpg';
      update %1$I.products set name='טבעת קוקטייל ספירים', metal='זהב לבן 18K', stone='אמרלד מרכזי, ספירים כחולים ויהלומים', price=54000, tag='תכשיט עילית' where img='img/ring3.jpg';
      update %1$I.products set name='קולייה אקוומרין', metal='זהב לבן 18K', stone='אקוומרינים, ספירים ויהלומים', price=46000, tag='' where img='img/neck2.jpg';
      update %1$I.products set name='סט אקוומרין: קולייה ועגילים', metal='זהב לבן 18K', stone='אקוומרינים, ספירים ויהלומים', price=78000, tag='סט' where img='img/ear1.jpg';
      update %1$I.products set active=false where img in ('img/neck1.jpg', 'img/ear2.jpg', 'img/ring2.jpg');
    $f$, s);
  end loop;
end $$;
notify pgrst, 'reload schema';
