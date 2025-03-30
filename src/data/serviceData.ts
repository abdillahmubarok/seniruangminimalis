// data/serviceData.ts

export interface ServiceDetail {
    id: string;
    overviewImage: string;
    overviewContent: string;
    gallery: {
        src: string;
        alt: string;
    }[];
    features: string[];
    faqs: {
        question: string;
        answer: string;
    }[];
    packages: {
        title: string;
        price: string;
        image: string;
        link: string;
    }[];
}

// Data layanan lengkap
const serviceData: Record<string, ServiceDetail> = {
    'plafon': {
        id: 'plafon',
        overviewImage: "/images/section/porto/plafon.jpg",
        overviewContent: "Plafon gypsum dan PVC adalah solusi langit-langit modern yang memberikan tampilan elegan pada interior rumah atau bangunan Anda. Dengan berbagai pilihan motif dan finishing, plafon ini dapat disesuaikan dengan gaya desain apapun.\n\nPlafon gypsum menawarkan fleksibilitas desain yang tinggi untuk menciptakan berbagai bentuk dan level, sementara plafon PVC menawarkan ketahanan terhadap air dan kelembaban yang ideal untuk kamar mandi dan dapur. Keduanya merupakan pilihan populer untuk meningkatkan estetika ruangan.",
        gallery: [
            {
                src: "/images/section/porto/plafon.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/plafon-2.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/plafon-3.jpg",
                alt: "Plafon gypsum tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/plafon-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/plafon-5.jpg",
                alt: "Plafon gypsum kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/plafon-6.jpg",
                alt: "Plafon gypsum dapur dengan pencahayaan LED",
            },
            // PVC
            {
                src: "/images/section/porto/plafon-pvc-1.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-2.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-3.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-4.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-5.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-6.jpg",
                alt: "Plafon pvc",
            }
        ],
        features: [
            "Tersedia dalam berbagai motif dan finishing",
            "Pemasangan rapi dan presisi",
            "Material berkualitas tinggi",
            "Tahan lama dan mudah dirawat",
            "Dapat disesuaikan dengan gaya desain apapun",
            "Isolasi suara yang baik",
            "Pemasangan cepat dan efisien",
            "Memberikan tampilan mewah dengan biaya terjangkau",
            "Garansi pengerjaan"
        ],
        faqs: [
            {
                question: "Berapa lama waktu pengerjaan pemasangan plafon?",
                answer: "Waktu pengerjaan bervariasi tergantung luas area, kompleksitas desain, dan kondisi lokasi. Untuk ruangan standard, pemasangan plafon gypsum biasanya membutuhkan waktu 3-7 hari kerja, sementara plafon PVC bisa lebih cepat yaitu 1-3 hari kerja."
            },
            {
                question: "Apakah material plafon tahan terhadap air dan kelembaban?",
                answer: "Plafon PVC sangat tahan terhadap air dan ideal untuk area basah seperti kamar mandi atau dapur. Sementara plafon gypsum reguler tidak tahan air, namun kami juga menyediakan opsi gypsum water resistant untuk area yang membutuhkan ketahanan terhadap kelembaban."
            },
            {
                question: "Bagaimana cara merawat plafon agar tetap awet?",
                answer: "Plafon sebaiknya dibersihkan dari debu secara berkala menggunakan kemoceng atau vacuum cleaner dengan sikat lembut. Hindari membersihkan dengan air berlebih terutama untuk plafon gypsum. Jika terdapat noda, bisa dibersihkan dengan kain lembab dan sabun netral."
            }
        ],
        packages: [
            {
                title: "Paket Plafon Gypsum Standard",
                price: "Rp85.000 - Rp120.000/m²",
                image: "/images/services/plafon-gypsum-package-1.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Plafon PVC Premium",
                price: "Rp100.000 - Rp150.000/m²",
                image: "/images/services/plafon-pvc-package-1.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Combo Gypsum & Panel Dinding",
                price: "Rp150.000 - Rp200.000/m²",
                image: "/images/services/combo-package-1.jpg",
                link: "/kontak"
            }
        ]
    },
    'wall-moulding': {
        id: 'wall-moulding',
        overviewImage: "/images/section/porto/wall.jpg",
        overviewContent: "Wall moulding adalah elemen dekoratif yang dipasang pada dinding untuk memberikan sentuhan elegan dan dimensi pada ruangan. Dengan berbagai pilihan motif dan finishing, wall moulding dapat meningkatkan tampilan interior ruangan Anda.\n\nWall moulding cocok untuk berbagai gaya desain, dari klasik hingga modern. Selain nilai estetika, wall moulding juga dapat digunakan untuk menyembunyikan sambungan dinding, kabel, atau ketidaksempurnaan dinding lainnya.",
        gallery: [
            {
                src: "/images/section/porto/wall-5.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/wall-4.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/wall.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/wall-3.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/wall-2.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/wall-1.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            }
        ],
        features: [
            "Tersedia dalam berbagai motif dan desain",
            "Dapat disesuaikan dengan gaya interior",
            "Material berkualitas tinggi",
            "Pemasangan rapi dan presisi",
            "Memberikan dimensi pada ruangan",
            "Tahan lama dan mudah dirawat",
            "Dapat dicat sesuai keinginan",
            "Pilihan material yang beragam",
            "Garansi pengerjaan"
        ],
        faqs: [
            {
                question: "Apakah wall moulding bisa dipasang di semua jenis dinding?",
                answer: "Ya, wall moulding dapat dipasang pada berbagai jenis dinding seperti beton, bata, gypsum, dan panel kayu. Teknik pemasangan akan disesuaikan dengan jenis dinding."
            },
            {
                question: "Berapa lama waktu pengerjaan wall moulding?",
                answer: "Waktu pengerjaan tergantung pada kompleksitas desain dan luas area. Untuk ruangan standard, biasanya membutuhkan waktu 2-5 hari kerja."
            },
            {
                question: "Apakah wall moulding tahan lama?",
                answer: "Wall moulding yang terbuat dari material berkualitas dan dipasang dengan benar dapat bertahan hingga puluhan tahun. Perawatan yang tepat juga akan memperpanjang umur wall moulding."
            }
        ],
        packages: [
            {
                title: "Paket Wall Moulding Klasik",
                price: "Rp90.000 - Rp150.000/m²",
                image: "/images/section/porto/wall-2.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Wall Moulding Modern",
                price: "Rp100.000 - Rp180.000/m²",
                image: "/images/section/porto/wall-3.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Wall Moulding Custom",
                price: "Rp150.000 - Rp250.000/m²",
                image: "/images/section/porto/wall-4.jpg",
                link: "/kontak"
            }
        ]
    },
    'backdrop-tv-kitchen-set': {
        id: 'backdrop-tv-kitchen-set',
        overviewImage: "/images/section/porto/backdrop.jpg",
        overviewContent: "Backdrop TV dan Kitchen Set adalah elemen interior yang memberikan nilai fungsional sekaligus estetika pada ruangan Anda. Backdrop TV memberikan fokus visual pada area hiburan, sedangkan Kitchen Set mengoptimalkan ruang dan alur kerja di dapur.\n\nKeduanya dirancang dengan memperhatikan kebutuhan dan gaya desain Anda. Dari gaya minimalis hingga mewah, kami dapat menciptakan Backdrop TV dan Kitchen Set yang sesuai dengan konsep interior rumah atau bangunan Anda.",
        gallery: [
            {
                src: "/images/section/porto/backdrop-1.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/backdrop-2.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/backdrop-3.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/backdrop-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/backdrop-5.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/backdrop-6.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            // Kitchen Set
            {
                src: "/images/section/porto/kitchen.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-2.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-3.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-4.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-5.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            }
        ],
        features: [
            "Desain custom sesuai kebutuhan",
            "Material berkualitas tinggi",
            "Finishing premium dan rapi",
            "Optimalisasi ruang dan fungsi",
            "Konsultasi desain gratis",
            "Pengerjaan cepat dan profesional",
            "Pilihan warna dan tekstur beragam",
            "Garansi produk dan pemasangan",
            "After-sales service"
        ],
        faqs: [
            {
                question: "Berapa lama waktu pengerjaan backdrop TV dan kitchen set?",
                answer: "Waktu pengerjaan tergantung pada kompleksitas desain dan ukuran. Untuk backdrop TV biasanya membutuhkan waktu 3-7 hari kerja, sedangkan kitchen set dapat membutuhkan waktu 7-14 hari kerja."
            },
            {
                question: "Apakah material yang digunakan tahan air?",
                answer: "Untuk kitchen set, kami menggunakan material yang tahan air dan tahan panas seperti HPL (High Pressure Laminate) dan granit untuk top table. Backdrop TV biasanya menggunakan multiplek dengan finishing HPL atau cat duco yang memiliki ketahanan terhadap kondisi normal ruangan."
            },
            {
                question: "Bisakah desain disesuaikan dengan ruangan yang terbatas?",
                answer: "Ya, kami dapat merancang backdrop TV dan kitchen set yang optimal untuk ruangan terbatas dengan tetap memperhatikan fungsi dan estetika. Konsultasi desain akan membantu menemukan solusi terbaik untuk ruangan Anda."
            }
        ],
        packages: [
            {
                title: "Paket Backdrop TV Minimalis",
                price: "Rp2.000.000 - Rp5.000.000",
                image: "/images/services/backdrop-tv-package-1.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Kitchen Set Standar",
                price: "Rp2.500.000 - Rp8.000.000/meter",
                image: "/images/services/kitchen-set-package-1.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Combo Interior",
                price: "Mulai Rp10.000.000",
                image: "/images/services/interior-combo-package.jpg",
                link: "/kontak"
            }
        ]
    },
    'partisi-background': {
        id: 'partisi-background',
        overviewImage: "/images/section/porto/partisi.jpg",
        overviewContent: "Partisi dan background merupakan solusi multifungsi untuk membagi ruang sekaligus meningkatkan estetika interior. Dengan material berkualitas dan desain kreatif, kami menciptakan pembatas ruang yang tidak hanya fungsional tetapi juga menjadi elemen dekoratif.\n\nPartisi kami cocok untuk berbagai kebutuhan mulai dari ruang kantor, restoran, hingga hunian pribadi. Tersedia dalam berbagai material seperti gypsum, kaca, kayu, dan WPC dengan pilihan desain modern yang dapat disesuaikan dengan konsep ruangan Anda.",
        gallery: [
            {
                src: "/images/section/porto/partisi-2.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/partisi.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/partisi-3.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/partisi-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/partisi-6.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/partisi-5.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            {
                src: "/images/section/porto/partisi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/partisi-7.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },

            // Background studio live
            {
                src: "/images/section/porto/bg-studio-live-1.jpg",
                alt: "Background studio live",
            },
            {
                src: "/images/section/porto/bg-studio-live-2.jpg",
                alt: "Background studio live",
            },
            {
                src: "/images/section/porto/bg-studio-live-3.jpg",
                alt: "Background studio live",
            },
            {
                src: "/images/section/porto/bg-studio-live-4.jpg",
                alt: "Background studio live",
            }
        ],
        features: [
            "Solusi pembagian ruang yang efektif",
            "Material kokoh dan tahan lama",
            "Desain modern dan multifungsi",
            "Pemasangan presisi dan rapi",
            "Tersedia material kedap suara",
            "Kustomisasi ukuran dan model",
            "Finishing premium anti noda",
            "Pilihan warna dan tekstur beragam",
            "Garansi kualitas pemasangan"
        ],
        faqs: [
            {
                question: "Apakah partisi bisa dipindah-pindah?",
                answer: "Kami menyediakan dua jenis partisi: fixed dan movable. Partisi fixed lebih kokoh dan permanen, sementara partisi movable menggunakan sistem rail yang memungkinkan pemindahan sesuai kebutuhan."
            },
            {
                question: "Material apa yang paling cocok untuk area basah?",
                answer: "Untuk area basah seperti kamar mandi atau dapur, kami merekomendasikan partisi dari material WPC atau PVC yang memiliki ketahanan air tinggi dan tidak mudah lapuk."
            },
            {
                question: "Berapa lama proses instalasi partisi?",
                answer: "Waktu instalasi tergantung luas area dan kompleksitas desain. Untuk partisi standard ruangan 3x4 meter, biasanya membutuhkan waktu 2-3 hari kerja."
            }
        ],
        packages: [
            {
                title: "Paket Partisi Gypsum Standard",
                price: "Rp150.000 - Rp250.000/m²",
                image: "/images/services/partisi-gypsum.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Partisi Kaca Frosted",
                price: "Rp300.000 - Rp500.000/m²",
                image: "/images/services/partisi-kaca.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Background Live Custom",
                price: "Rp1.500.000 - Rp3.500.000",
                image: "/images/services/background-live.jpg",
                link: "/kontak"
            }
        ]
    },
    'kanopi-eksterior': {
        id: 'kanopi-eksterior',
        overviewImage: "/images/section/porto/kanopi-5.jpg",
        overviewContent: "Kanopi dan desain eksterior kami memberikan perlindungan sekaligus meningkatkan nilai estetika bangunan. Dibuat dari material kuat seperti galvalume, polycarbonate, dan WPC, kanopi kami tahan terhadap cuaca ekstrim dan memberikan keteduhan optimal.\n\nKami menyediakan berbagai model kanopi modern mulai dari model flat, pelana, hingga lengkung. Selain kanopi, kami juga menangani berbagai pekerjaan eksterior lain seperti pagar, gerbang, dan dekorasi outdoor.",
        gallery: [
            {
                src: "/images/section/porto/kanopi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-6.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/kanopi-5.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/kanopi-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/kanopi-3.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-2.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            {
                src: "/images/section/porto/kanopi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-9.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-1.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            }
        ],
        features: [
            "Material anti karat dan tahan lama",
            "Struktur rangka kokoh",
            "Desain modern dan aerodinamis",
            "Pemasangan profesional",
            "Tersedia sistem drainase terintegrasi",
            "Pilihan warna beragam",
            "Perlindungan UV maksimal",
            "Perawatan mudah",
            "Garansi struktur 5 tahun"
        ],
        faqs: [
            {
                question: "Apakah kanopi perlu izin pemasangan?",
                answer: "Untuk kanopi dengan ukuran standar (maksimal 3m dari bangunan utama) biasanya tidak memerlukan izin. Kami akan membantu konsultasi teknis jika diperlukan izin khusus."
            },
            {
                question: "Bagaimana perawatan kanopi?",
                answer: "Kanopi cukup dibersihkan dengan air sabun secara berkala. Untuk material polycarbonate, kami merekomendasikan pembersihan tanpa bahan kimia keras."
            },
            {
                question: "Bisa pasang di area yang sudah ada bangunan?",
                answer: "Ya, kami berpengalaman melakukan pemasangan kanopi di area terbatas dan bangunan existing dengan tetap menjaga keamanan struktur."
            }
        ],
        packages: [
            {
                title: "Paket Kanopi Polycarbonate",
                price: "Rp400.000 - Rp600.000/m²",
                image: "/images/services/kanopi-polycarbonate.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Kanopi Galvalume",
                price: "Rp550.000 - Rp800.000/m²",
                image: "/images/services/kanopi-galvalume.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Kombo Kanopi + Pagar",
                price: "Mulai Rp7.500.000",
                image: "/images/services/kanopi-pagar.jpg",
                link: "/kontak"
            }
        ]
    },
    'custom-project': {
        id: 'custom-project',
        overviewImage: "/images/section/custom-request.jpg",
        overviewContent: "Layanan proyek custom kami dirancang untuk mewujudkan ide-ide unik Anda dalam bentuk interior maupun eksterior. Dengan tim desainer berpengalaman, kami siap membantu merealisasikan konsep yang paling kompleks sekalipun.\n\nKami menerima berbagai proyek khusus mulai dari desain furniture custom, renovasi khusus, hingga pembuatan elemen dekoratif unik. Konsultasikan kebutuhan Anda dan biarkan kami yang mengeksekusi dengan presisi.",
        gallery: [
            {
                src: "/images/section/porto/kanopi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-6.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/kanopi-5.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/kanopi-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/kanopi-3.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-2.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            {
                src: "/images/section/porto/kanopi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-9.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kanopi-1.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/wall-5.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/wall-4.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/wall.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/wall-3.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/wall-2.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/wall-1.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            {
                src: "/images/section/porto/plafon.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/plafon-2.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/plafon-3.jpg",
                alt: "Plafon gypsum tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/plafon-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/plafon-5.jpg",
                alt: "Plafon gypsum kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/plafon-6.jpg",
                alt: "Plafon gypsum dapur dengan pencahayaan LED",
            },
            // PVC
            {
                src: "/images/section/porto/plafon-pvc-1.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-2.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-3.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-4.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-5.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-6.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/plafon-2.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/plafon-3.jpg",
                alt: "Plafon gypsum tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/plafon-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/plafon-5.jpg",
                alt: "Plafon gypsum kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/plafon-6.jpg",
                alt: "Plafon gypsum dapur dengan pencahayaan LED",
            },
            // PVC
            {
                src: "/images/section/porto/plafon-pvc-1.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-2.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-3.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-4.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-5.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/plafon-pvc-6.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/partisi-2.jpg",
                alt: "Plafon pvc",
            },
            {
                src: "/images/section/porto/backdrop-1.jpg",
                alt: "Plafon gypsum modern dengan lampu tersembunyi",
            },
            {
                src: "/images/section/porto/backdrop-2.jpg",
                alt: "Plafon gypsum dengan desain bertingkat",
            },
            {
                src: "/images/section/porto/backdrop-3.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/backdrop-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/backdrop-5.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/backdrop-6.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            // Kitchen Set
            {
                src: "/images/section/porto/kitchen.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-2.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-3.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-4.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/kitchen-5.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/partisi-3.jpg",
                alt: "Plafon PVC tekstur kayu pada ruang tamu",
            },
            {
                src: "/images/section/porto/partisi-4.jpg",
                alt: "Plafon gypsum ruang keluarga dengan lampu gantung",
            },
            {
                src: "/images/section/porto/partisi-6.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/partisi-5.jpg",
                alt: "Plafon PVC dapur dengan pencahayaan LED",
            },
            {
                src: "/images/section/porto/partisi-8.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            },
            {
                src: "/images/section/porto/partisi-7.jpg",
                alt: "Plafon PVC kamar mandi tahan air",
            }
        ],
        features: [
            "Konsultasi desain gratis",
            "Tim desainer profesional",
            "Fleksibilitas material",
            "Pengerjaan dengan CNC router",
            "Prototipe 3D sebelum produksi",
            "Pengawasan kualitas ketat",
            "Pemasangan oleh ahli",
            "Garansi pengerjaan",
            "Layanan purna jual"
        ],
        faqs: [
            {
                question: "Bagaimana proses pengerjaan proyek custom?",
                answer: "Proses dimulai dengan konsultasi kebutuhan, pembuatan desain 3D, persetujuan konsep, produksi, hingga instalasi. Kami selalu melibatkan klien di setiap tahapannya."
            },
            {
                question: "Apakah menerima proyek luar kota?",
                answer: "Ya, kami melayani proyek di seluruh Indonesia dengan ketentuan tertentu. Biaya transportasi dan akomodasi tim akan ditambahkan sesuai lokasi."
            },
            {
                question: "Berapa minimal budget untuk proyek custom?",
                answer: "Tidak ada minimal budget. Kami akan menyesuaikan material dan skala pekerjaan dengan anggaran yang tersedia tanpa mengorbankan kualitas."
            }
        ],
        packages: [
            {
                title: "Paket Desain + Produksi",
                price: "Mulai Rp5.000.000",
                image: "/images/services/custom-design.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Furniture Custom",
                price: "Mulai Rp2.500.000/item",
                image: "/images/services/custom-furniture.jpg",
                link: "/kontak"
            },
            {
                title: "Paket Renovasi Lengkap",
                price: "Mulai Rp15.000.000",
                image: "/images/services/custom-renovation.jpg",
                link: "/kontak"
            }
        ]
    }
}

export default serviceData;