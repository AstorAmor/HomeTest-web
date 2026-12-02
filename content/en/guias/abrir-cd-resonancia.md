---
titulo: How to open an MRI CD (and what to do if your computer has no CD drive)
subtitulo: What is on the CD, how to view the images on Windows, on a Mac and on your phone, and how to get them to your doctor without losing quality.
descripcion: How to open the CD from an MRI, CT scan or X-ray: what a DICOM file is, what to do without a CD drive, how to view it on your phone and how to send it to your doctor.
titulo_seo: How to open an MRI CD and view DICOM files · Kuova Health
otros_nombres: MRI CD, MRI disc, DICOM file, DICOMDIR, DICOM viewer, view an MRI on your phone, send an MRI to your doctor, CT scan CD
sameas: https://es.wikipedia.org/wiki/DICOM
orden: 10
fecha: 2026-11-27
revisado: 2026-11-27
lectura: 6 min
estado: publicado
interruptor: estrategia-2027
---

The CD you are given after an MRI, a CT scan or an X-ray stores your images in DICOM format, the standard for medical imaging[^1]. To view them you need a CD drive (or a copy on USB or as a download) and a DICOM viewer: the CD itself often includes one for Windows, and if not, there are free viewers for Windows, Mac and Linux[^3][^4]. If your computer has no CD drive, ask the centre for a copy: you are entitled to one[^5].

## What is on the CD

When you open the CD in the file explorer, you will usually see:

- A **DICOMDIR** file: the disc's index. It says which studies, series and images there are and where each one is[^2].
- One or more folders with unclear names (DICOM, IMAGES, S0001…) containing hundreds of files, often **without an extension**. Each file is an image or a slice; an MRI has several series, and each series has dozens or hundreds of slices.
- Sometimes, a **viewer** from the centre itself (a program with a name such as "Viewer" or "autorun") and, in some cases, the **report** as a PDF.

The DICOM format stores the image and its data in each file: who you are, the date, the equipment and how the study was done[^1]. That is why a DICOM file does not open with your computer's photo viewer, and why it should be handled with the same care as any medical document.

## How to open it on Windows

1. Insert the CD and open the file explorer.
2. If the disc includes a viewer, open it: it is usually in the root of the CD. Some start on their own when you insert the disc.
3. If it has no viewer or the viewer doesn't work, install a free one, such as Weasis (open source, for Windows, Mac and Linux)[^3] or MicroDicom (free for non-commercial use, for Windows)[^4], and open the DICOMDIR file or the whole folder with it.
4. Copy the whole folder from the CD to your computer or to a USB stick. CDs get scratched and lost, and a copy saves you asking for another one.

## How to open it on a Mac

The viewers included on CDs are usually Windows programs and do not work on a Mac. Copy the contents of the disc to the computer and open them with a Mac viewer, such as Weasis[^3]. If your Mac has no CD drive, see the next section.

## If your computer has no CD drive

Fewer and fewer laptops come with a drive. You have three options:

- **An external USB drive.** They are cheap and plug in like a memory stick.
- **Ask the centre for another copy**, on USB or as a download. Spanish law recognises your right to access your medical record and to obtain a copy of the data in it, and the images are part of it[^5]. More and more centres, public and private, offer the images on their patient portal.
- **Have someone with a drive make the copy for you**: copying the whole folder from the CD to a USB stick is enough.

## How to view an MRI on your phone

Your phone cannot open DICOM files without help. The options are a DICOM viewer app or a service that stores your images and shows them to you in the browser. In both cases, check where the files are stored and who can see them: each one contains your name and your data[^1]. Be wary of websites that ask you to upload the study without saying where they store it or for how long.

## How to send an MRI to your doctor

- **Take the CD or the USB copy** to the appointment. It is the simplest option if the doctor has a drive.
- **Share a link** from the centre's portal or from the service where you store your images, if it lets you. That way the doctor sees the complete study, with all its slices, without downloading anything.
- **Don't send screenshots or photos of the screen** as a substitute: the slices and the study data are lost. If you send them for a quick query, say that they are only part of it.
- Also bring the radiologist's **report**: it is what your doctor will read first.

## Where to keep them so you don't have to look for them again

The most practical thing is to keep them with the rest of your medical history: the report, the tests from those dates and what the specialist told you. In Kuova you can store your X-rays, MRIs and CT scans, view them on your phone or in the browser and share them with your doctor. We explain how in [your medical images, without a CD](/en/imagenes-medicas).

## Frequently asked questions

### What is a DICOM file?

It is the standard format for medical images: X-rays, MRIs, CT scans or ultrasounds. Each file carries the image and the study and patient data, and equipment and software from all manufacturers understand it[^1].

### Why won't the MRI open on my computer?

Because DICOM files are not photos: they need a DICOM viewer. If the CD includes a Windows viewer and you have a Mac, it won't start either. Install a free viewer and open the DICOMDIR file or the CD folder with it[^3][^4].

### Can I ask for my images on USB instead of CD?

You can ask for a copy of your medical record, which includes the images[^5]. The format depends on the centre: many already provide them on USB or on their patient portal. Ask when you book the appointment or when you collect the report.

### Is it safe to upload my MRI to a website?

It depends on the website. Check where it stores the files, who can see them, whether you can delete them and whether it asks your permission for anything else. Your images carry your name and your health data.

[^1]: DICOM Standards Committee. About DICOM: Overview. NEMA. [dicomstandard.org](https://www.dicomstandard.org/about)
[^2]: DICOM PS3.10: Media Storage and File Format for Media Interchange. NEMA. [dicom.nema.org](https://dicom.nema.org/medical/dicom/current/output/html/part10.html)
[^3]: Weasis, open-source DICOM viewer. [weasis.org](https://weasis.org/en/)
[^4]: MicroDicom, free DICOM viewer for non-commercial use. [microdicom.com](https://www.microdicom.com/)
[^5]: Ley 41/2002, de 14 de noviembre, básica reguladora de la autonomía del paciente y de derechos y obligaciones en materia de información y documentación clínica, article 18. *BOE*, BOE-A-2002-22188. [boe.es](https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188)
