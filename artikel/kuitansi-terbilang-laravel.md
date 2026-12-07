# Kuitansi dengan terbilang di Laravel, 10 menit

Diuji dengan Laravel 13.44.1 dan PHP 8.5.13 (29 Nov 2026) serta image `ghcr.io/gvjavx/ddreport` 0.4.9 (8 Des 2026).

Kuitansi butuh tiga hal yang merepotkan di PDF berbasis HTML: terbilang, ukuran A5 mendatar yang pas, dan tata letak yang suatu hari diminta berubah. Di sini ketiganya dipindah ke satu template JSON. Laravel cukup mengirim template dan datanya lewat HTTP, tanpa paket tambahan.

## 1. Jalankan server cetak

```sh
docker run -d -p 127.0.0.1:8080:8080 -e DDREPORT_TOKEN=rahasia-panjang ghcr.io/gvjavx/ddreport
```

## 2. Ambil template kuitansi

```sh
mkdir -p resources/reports
curl -o resources/reports/kwitansi.json https://gvjavx.github.io/DdDesignReport-website/templates/kwitansi.json
```

Terbilangnya sudah ada di dalam template: `{{upper(terbilang(amount))}} RUPIAH`.

## 3. Simpan alamat dan token

Di `.env`:

```
DDREPORT_URL=http://127.0.0.1:8080
DDREPORT_TOKEN=rahasia-panjang
```

Di `config/services.php`, di dalam array yang sudah ada:

```php
'ddreport' => ['url' => env('DDREPORT_URL'), 'token' => env('DDREPORT_TOKEN')],
```

## 4. Rute cetak

Isi `routes/web.php`:

```php
<?php

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;

Route::get('/kuitansi.pdf', function () {
    $laporan = json_decode(file_get_contents(resource_path('reports/kwitansi.json')));
    $data = [
        'number' => 'KW-2026-0318',
        'payer' => 'Ibu Sari Handayani',
        'amount' => 2750000,
        'purpose' => 'Sewa ruang pertemuan Aula Melati, 20 Oktober 2026',
        'city' => 'Surabaya',
        'date' => '15 Oktober 2026',
        'receiver' => 'Bagus Santoso',
    ];
    $pdf = Http::withToken(config('services.ddreport.token'))
        ->post(config('services.ddreport.url').'/render?format=pdf', ['template' => $laporan->template ?? $laporan, 'data' => $data])
        ->throw()->body();

    return response($pdf)->header('Content-Type', 'application/pdf');
});
```

Jalankan `php artisan serve`, buka `http://127.0.0.1:8000/kuitansi.pdf`. Uang sejumlahnya tertulis "DUA JUTA TUJUH RATUS LIMA PULUH RIBU RUPIAH". Di aplikasi sungguhan, ganti array `$data` dengan isi model, dan lindungi rutenya dengan login.

## 5. Mengubah tata letak

Server tadi juga menjalankan designer. Buka `http://127.0.0.1:8080/#token=rahasia-panjang`, pilih **Open…** dan buka `resources/reports/kwitansi.json`, geser elemennya, klik **Save template**, lalu timpa berkas itu dengan `report.json` yang terunduh. Kode PHP tidak berubah: `$laporan->template ?? $laporan` menerima kedua bentuk berkas. Designer yang sama bisa dipasang di aplikasi Anda supaya klien mengubah kopnya sendiri: [panduan integrasi](https://gvjavx.github.io/DdDesignReport-website/integrasi.html).

Kodenya MIT: [github.com/gvjavx/DdDesignReport](https://github.com/gvjavx/DdDesignReport). Butuh template kuitansi atau faktur dengan format perusahaan Anda? Lihat [jasa](https://gvjavx.github.io/DdDesignReport-website/#jasa).
