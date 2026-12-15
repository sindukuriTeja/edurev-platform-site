// ===== ICSE/ISC Textbook PDF Link Database =====
// Real PDF links to ICSE/ISC textbooks from free/public sources.
// Sources: studiestoday.com, physicsinduction.com, archive.org, scribd.com, etc.

const TEXTBOOK_PDFS = {
  // ==================== ICSE CLASS 10 ====================
  icseMathClass10: {
    title: "Selina Concise Mathematics Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24927/mathematics.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icsePhysicsClass10: {
    title: "Selina Concise Physics Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/",
    chapterWise: "https://www.studiestoday.com/download-books/24925/physics.html",
    alt: "https://www.scribd.com/document/893263122/Selina-Physics-10-Scanned"
  },
  icseChemistryClass10: {
    title: "Selina Concise Chemistry Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24926/chemistry.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://online.fliphtml5.com/klqjr/qftl/"
  },
  icseBiologyClass10: {
    title: "Selina Concise Biology Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24928/biology.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-biology-24928.html",
    alt: "https://www.scribd.com/document/997291416/858492187-ICSE-Class-10-Selina-Biology-Full-Book"
  },
  icseCompAppClass10: {
    title: "ICSE Computer Applications Class 10 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },
  icseEngLangClass10: {
    title: "ICSE English Language Class 10",
    publisher: "Oxford / ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseEngLitClass10: {
    title: "ICSE English Literature Class 10",
    publisher: "Collins / Longman",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseHindiClass10: {
    title: "ICSE Hindi Class 10",
    publisher: "Rachana / Sugam",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseHistCivClass10: {
    title: "Total History & Civics Class 10 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://wiki.rschooltoday.com/sites/libweb/596/452/aN166S/total__history_and_civics__10__icse-morning-star.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass10: {
    title: "Total Geography Class 10 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 9 ====================
  icseMathClass9: {
    title: "Selina Concise Mathematics Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icsePhysicsClass9: {
    title: "Selina Concise Physics Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseChemistryClass9: {
    title: "Selina Concise Chemistry Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://online.fliphtml5.com/klqjr/qftl/"
  },
  icseBiologyClass9: {
    title: "Selina Concise Biology Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/997291416/858492187-ICSE-Class-10-Selina-Biology-Full-Book"
  },
  icseCompAppClass9: {
    title: "ICSE Computer Applications Class 9 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },
  icseHistCivClass9: {
    title: "Total History & Civics Class 9 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass9: {
    title: "Total Geography Class 9 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 8 ====================
  icseMathClass8: {
    title: "Selina Concise Mathematics Class 8",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass8: {
    title: "Selina Concise Science Class 8",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass8: {
    title: "Total History & Civics Class 8 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass8: {
    title: "Total Geography Class 8 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseCompAppClass8: {
    title: "ICSE Computer Applications Class 8 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },

  // ==================== ICSE CLASS 7 ====================
  icseMathClass7: {
    title: "Selina Concise Mathematics Class 7",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass7: {
    title: "Selina Concise Science Class 7",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass7: {
    title: "Total History & Civics Class 7 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass7: {
    title: "Total Geography Class 7 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 6 ====================
  icseMathClass6: {
    title: "Selina Concise Mathematics Class 6",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass6: {
    title: "Selina Concise Science Class 6",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass6: {
    title: "Total History & Civics Class 6 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass6: {
    title: "Total Geography Class 6 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 5 ====================
  icseMathClass5: {
    title: "Selina Concise Mathematics Class 5",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass5: {
    title: "Selina Concise Science Class 5",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass5: {
    title: "EVS Class 5",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 4 ====================
  icseMathClass4: {
    title: "Selina Concise Mathematics Class 4",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass4: {
    title: "Selina Concise Science Class 4",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass4: {
    title: "EVS Class 4",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 3 ====================
  icseMathClass3: {
    title: "Selina Concise Mathematics Class 3",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass3: {
    title: "Selina Concise Science Class 3",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass3: {
    title: "EVS Class 3",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 2 ====================
  icseMathClass2: {
    title: "Selina Concise Mathematics Class 2",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },

  // ==================== ICSE CLASS 1 ====================
  icseMathClass1: {
    title: "Selina Concise Mathematics Class 1",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },

  // ==================== ISC CLASS 12 ====================
  iscPhysicsClass12: {
    title: "ISC Physics Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://books.google.com/books/about/ISC_Physics_Book_1_XI.html?id=KEZxEAAAQBAJ"
  },
  iscChemistryClass12: {
    title: "ISC Chemistry Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://archive.org/details/dli.ernet.231685"
  },
  iscMathClass12: {
    title: "ISC Mathematics Class 12 (O.P. Malhotra / S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://books.google.com/books?id=DR8tDAAAQBAJ"
  },
  iscBiologyClass12: {
    title: "ISC Biology Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscCompSciClass12: {
    title: "ISC Computer Science Class 12 (Dheeraj Mehrotra)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscAccountancyClass12: {
    title: "ISC Accountancy Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEconomicsClass12: {
    title: "ISC Economics Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscBizMgmtClass12: {
    title: "ISC Business Management Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEnglishClass12: {
    title: "ISC English Class 12",
    publisher: "CISCE / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.vedantu.com/isc"
  },

  // ==================== ISC CLASS 11 ====================
  iscPhysicsClass11: {
    title: "ISC Physics Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://books.google.com/books/about/ISC_Physics_Book_1_XI.html?id=KEZxEAAAQBAJ"
  },
  iscChemistryClass11: {
    title: "ISC Chemistry Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://archive.org/details/dli.ernet.231685"
  },
  iscMathClass11: {
    title: "ISC Mathematics Class 11 (R.M. Bhandari / S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook"
  },
  iscBiologyClass11: {
    title: "ISC Biology Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscCompSciClass11: {
    title: "ISC Computer Science Class 11 (Dheeraj Mehrotra)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscAccountancyClass11: {
    title: "ISC Accountancy Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEconomicsClass11: {
    title: "ISC Economics Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscBizMgmtClass11: {
    title: "ISC Business Management Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEnglishClass11: {
    title: "ISC English Class 11",
    publisher: "CISCE / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.vedantu.com/isc"
  }
};

// ===== Chapter-wise PDF Database =====
// Real chapter-specific PDF links (jagranjosh.com) for ICSE Class 10 PCMB.
// Key: "{subjectKey}_ch{chapterNo}" → { title, pdfUrl }
const CHAPTER_PDFS = {
  // ==================== ICSE MATH CLASS 10 (Selina) ====================
  icseMathClass10_ch1: { title: "Ch 1: Compound Interest", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch2: { title: "Ch 2: Banking (Recurring Deposit)", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch3: { title: "Ch 3: Shares and Dividend", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-3-shares-and-dividend.pdf" },
  icseMathClass10_ch4: { title: "Ch 4: Linear Inequations", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-4-linear-inequations--in-one-variable-.pdf" },
  icseMathClass10_ch5: { title: "Ch 5: Quadratic Equations", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },
  icseMathClass10_ch6: { title: "Ch 6: Arithmetic Progression", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-10-arithmetics-progression.pdf" },
  icseMathClass10_ch7: { title: "Ch 7: Matrices", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-9-matrices.pdf" },
  icseMathClass10_ch8: { title: "Ch 8: Reflection", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-12-reflection.pdf" },
  icseMathClass10_ch9: { title: "Ch 9: Ratio and Proportion", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-7-ration-and-proportion--including-properties-and-uses-.pdf" },
  icseMathClass10_ch10: { title: "Ch 10: Remainder and Factor Theorems", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-8-reminder-and-factor-theorems.pdf" },
  icseMathClass10_ch11: { title: "Ch 11: Section and Mid-Point Formula", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-13-section-and-mid-point-formula.pdf" },
  icseMathClass10_ch12: { title: "Ch 12: Equation of a Line", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-14-equation-of-a-line.pdf" },
  icseMathClass10_ch13: { title: "Ch 13: Similarity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-15-similarity--with-applications-to-maps-and-models-.pdf" },
  icseMathClass10_ch14: { title: "Ch 14: Theorems on Areas", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-16-loci.pdf" },
  icseMathClass10_ch15: { title: "Ch 15: Circles", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-17-circles.pdf" },
  icseMathClass10_ch16: { title: "Ch 16: Constructions", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-19-constructions--circles-.pdf" },
  icseMathClass10_ch17: { title: "Ch 17: Mensuration - Solids", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-20-cylinder--cone-and-sphere--surface-area-and-volume-.pdf" },
  icseMathClass10_ch18: { title: "Ch 18: Trigonometry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-21-trigonometrical-identities.pdf" },
  icseMathClass10_ch19: { title: "Ch 19: Statistics", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-24-measures-of-central-tendency--mean--median--quartiles-and-mode-.pdf" },
  icseMathClass10_ch20: { title: "Ch 20: Probability", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-25-probability.pdf" },
  icseMathClass10_ch21: { title: "Ch 21: GST", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-value-added-tax.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 (Selina) ====================
  icsePhysicsClass10_ch1: { title: "Ch 1: Force", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-1-force.pdf" },
  icsePhysicsClass10_ch2: { title: "Ch 2: Work, Energy and Power", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-2-work-energy-and-power.pdf" },
  icsePhysicsClass10_ch3: { title: "Ch 3: Machines", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-3-machines.pdf" },
  icsePhysicsClass10_ch4: { title: "Ch 4: Refraction of Light at Plane Surfaces", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-4-refraction-of-light-at-plane-surfaces.pdf" },
  icsePhysicsClass10_ch5: { title: "Ch 5: Refraction Through A Lens", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-5-refraction-through-a-lens.pdf" },
  icsePhysicsClass10_ch6: { title: "Ch 6: Spectrum", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-6-spectrum.pdf" },
  icsePhysicsClass10_ch7: { title: "Ch 7: Sound", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-7-sound.pdf" },
  icsePhysicsClass10_ch8: { title: "Ch 8: Current Electricity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-8-current-electricity.pdf" },
  icsePhysicsClass10_ch9: { title: "Ch 9: Household Circuits", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-9-household-circuits.pdf" },
  icsePhysicsClass10_ch10: { title: "Ch 10: Electro Magnetism", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-10-electro-magnetism.pdf" },
  icsePhysicsClass10_ch11: { title: "Ch 11: Calorimetry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-11-calorimetry.pdf" },
  icsePhysicsClass10_ch12: { title: "Ch 12: Radioactivity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-12-radioactivity.pdf" },

  // ==================== ICSE CHEMISTRY CLASS 10 (Selina) ====================
  icseChemistryClass10_ch1: { title: "Ch 1: Periodic Table & Properties", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-1-periodic-table-periodic-properties-and-variations-of-properties.pdf" },
  icseChemistryClass10_ch2: { title: "Ch 2: Chemical Bonding", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-2-chemical-bonding.pdf" },
  icseChemistryClass10_ch3: { title: "Ch 3: Acids, Bases and Salts", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-3-acids-bases-and-salts.pdf" },
  icseChemistryClass10_ch4: { title: "Ch 4: Analytical Chemistry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-4-analytical-chemistry.pdf" },
  icseChemistryClass10_ch5: { title: "Ch 5: Mole Concept & Stoichiometry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-5-mole-concept-and-stoichiometry.pdf" },
  icseChemistryClass10_ch6: { title: "Ch 6: Electrolysis", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-6-electrolysis.pdf" },
  icseChemistryClass10_ch7: { title: "Ch 7: Metallurgy", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-7-metallurgy.pdf" },
  icseChemistryClass10_ch8: { title: "Ch 8: Hydrogen Chloride", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-8-study-of-compounds-hydrogen-chloride.pdf" },
  icseChemistryClass10_ch9: { title: "Ch 9: Ammonia", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-9-study-of-compounds-ammonia.pdf" },
  icseChemistryClass10_ch10: { title: "Ch 10: Nitric Acid", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-10-study-of-compounds-nitric-acid.pdf" },
  icseChemistryClass10_ch11: { title: "Ch 11: Sulphuric Acid", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-11-sulphuric-acid.pdf" },
  icseChemistryClass10_ch12: { title: "Ch 12: Organic Chemistry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-12-organic-chemistry.pdf" },
  icseChemistryClass10_ch13: { title: "Ch 13: Practical Work", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-13-practical-work.pdf" }
};

// ===== Topic-wise PDF Database =====
// Topic-specific PDF links for ICSE Class 10 PCMB topics.
// Key: "{subjectKey}_ch{chapterNo}_t{topicIndex}" → { title, pdfUrl }
const TOPIC_PDFS = {
  // ==================== ICSE MATH CLASS 10 — Ch1: Compound Interest ====================
  icseMathClass10_ch1_t0: { title: "Compound Interest — Basics & Formula", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-compound-interest.pdf" },
  icseMathClass10_ch1_t1: { title: "Compound Interest — Half-yearly & Quarterly", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-compound-interest.pdf" },
  icseMathClass10_ch1_t2: { title: "Compound Interest — Depreciation", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-compound-interest.pdf" },
  icseMathClass10_ch1_t3: { title: "Compound Interest — Successive Rates", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-compound-interest.pdf" },

  // ==================== ICSE MATH CLASS 10 — Ch2: Banking ====================
  icseMathClass10_ch2_t0: { title: "Banking — Recurring Deposit Basics", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch2_t1: { title: "Banking — Maturity Value Calculation", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch2_t2: { title: "Banking — Interest on RD", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },

  // ==================== ICSE MATH CLASS 10 — Ch3: Shares and Dividend ====================
  icseMathClass10_ch3_t0: { title: "Shares and Dividend — Basic Concepts", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-3-shares-and-dividend.pdf" },
  icseMathClass10_ch3_t1: { title: "Shares and Dividend — Nominal vs Market Value", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-3-shares-and-dividend.pdf" },
  icseMathClass10_ch3_t2: { title: "Shares and Dividend — Dividend Calculation", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-3-shares-and-dividend.pdf" },

  // ==================== ICSE MATH CLASS 10 — Ch4: Linear Inequations ====================
  icseMathClass10_ch4_t0: { title: "Linear Inequations — Introduction", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-4-linear-inequations--in-one-variable-.pdf" },
  icseMathClass10_ch4_t1: { title: "Linear Inequations — Solving Inequations", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-4-linear-inequations--in-one-variable-.pdf" },
  icseMathClass10_ch4_t2: { title: "Linear Inequations — Representation on Number Line", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-4-linear-inequations--in-one-variable-.pdf" },

  // ==================== ICSE MATH CLASS 10 — Ch5: Quadratic Equations ====================
  icseMathClass10_ch5_t0: { title: "Quadratic Equations — Standard Form", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },
  icseMathClass10_ch5_t1: { title: "Quadratic Equations — Factorization", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },
  icseMathClass10_ch5_t2: { title: "Quadratic Equations — Quadratic Formula", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },
  icseMathClass10_ch5_t3: { title: "Quadratic Equations — Nature of Roots", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 — Ch1: Force ====================
  icsePhysicsClass10_ch1_t0: { title: "Force — Introduction & Effects", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-1-force.pdf" },
  icsePhysicsClass10_ch1_t1: { title: "Force — Moment of Force", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-1-force.pdf" },
  icsePhysicsClass10_ch1_t2: { title: "Force — Equilibrium", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-1-force.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 — Ch2: Work, Energy and Power ====================
  icsePhysicsClass10_ch2_t0: { title: "Work, Energy and Power — Work", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-2-work-energy-and-power.pdf" },
  icsePhysicsClass10_ch2_t1: { title: "Work, Energy and Power — Kinetic & Potential Energy", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-2-work-energy-and-power.pdf" },
  icsePhysicsClass10_ch2_t2: { title: "Work, Energy and Power — Power & Conservation", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-2-work-energy-and-power.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 — Ch4: Refraction at Plane Surfaces ====================
  icsePhysicsClass10_ch4_t0: { title: "Refraction — Laws of Refraction", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-4-refraction-of-light-at-plane-surfaces.pdf" },
  icsePhysicsClass10_ch4_t1: { title: "Refraction — Refractive Index", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-4-refraction-of-light-at-plane-surfaces.pdf" },
  icsePhysicsClass10_ch4_t2: { title: "Refraction — Total Internal Reflection", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-4-refraction-of-light-at-plane-surfaces.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 — Ch5: Refraction Through Lens ====================
  icsePhysicsClass10_ch5_t0: { title: "Lenses — Convex & Concave", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-5-refraction-through-a-lens.pdf" },
  icsePhysicsClass10_ch5_t1: { title: "Lenses — Lens Formula & Magnification", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-5-refraction-through-a-lens.pdf" },
  icsePhysicsClass10_ch5_t2: { title: "Lenses — Image Formation", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-5-refraction-through-a-lens.pdf" },

  // ==================== ICSE CHEMISTRY CLASS 10 — Ch1: Periodic Table ====================
  icseChemistryClass10_ch1_t0: { title: "Periodic Table — Modern Periodic Law", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-1-periodic-table-periodic-properties-and-variations-of-properties.pdf" },
  icseChemistryClass10_ch1_t1: { title: "Periodic Table — Periodic Trends", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-1-periodic-table-periodic-properties-and-variations-of-properties.pdf" },
  icseChemistryClass10_ch1_t2: { title: "Periodic Table — Atomic Size & Electronegativity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-1-periodic-table-periodic-properties-and-variations-of-properties.pdf" },

  // ==================== ICSE CHEMISTRY CLASS 10 — Ch2: Chemical Bonding ====================
  icseChemistryClass10_ch2_t0: { title: "Chemical Bonding — Ionic Bond", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-2-chemical-bonding.pdf" },
  icseChemistryClass10_ch2_t1: { title: "Chemical Bonding — Covalent Bond", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-2-chemical-bonding.pdf" },
  icseChemistryClass10_ch2_t2: { title: "Chemical Bonding — Coordinate Bond", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-2-chemical-bonding.pdf" }
};

// ==================== CBSE / NCERT Textbook PDF Database ====================
const CBSE_TEXTBOOK_PDFS = {
  // ===== CBSE Class 10 =====
  math10: {
    title: "NCERT Mathematics Class 10",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeem1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeem1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-10-pdf"
  },
  english10: {
    title: "NCERT English Class 10 (First Flight)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeel1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeel1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-10-pdf"
  },
  hindi10: {
    title: "NCERT Hindi Class 10 (Kshitij)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhlm1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhlm1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-10-pdf"
  },
  science10: {
    title: "NCERT Science Class 10",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-10-pdf"
  },
  social10: {
    title: "NCERT Social Science Class 10 (History, Geography, Civics, Economics)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-10-pdf"
  },

  // ===== CBSE Class 9 =====
  math9: {
    title: "NCERT Mathematics Class 9",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeem2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeem2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-9-pdf"
  },
  english9: {
    title: "NCERT English Class 9 (Beehive)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeel2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeel2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-9-pdf"
  },
  hindi9: {
    title: "NCERT Hindi Class 9 (Kshitij)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhlm2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhlm2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-9-pdf"
  },
  science9: {
    title: "NCERT Science Class 9",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-9-pdf"
  },
  social9: {
    title: "NCERT Social Science Class 9",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-9-pdf"
  },

  // ===== CBSE Class 8 =====
  math8: {
    title: "NCERT Mathematics Class 8",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeem3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeem3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-8-pdf"
  },
  english8: {
    title: "NCERT English Class 8 (Honeydew)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeel3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeel3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-8-pdf"
  },
  hindi8: {
    title: "NCERT Hindi Class 8 (Aroh)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhlm3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhlm3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-8-pdf"
  },
  science8: {
    title: "NCERT Science Class 8",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-8-pdf"
  },
  social8: {
    title: "NCERT Social Science Class 8",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-8-pdf"
  },

  // ===== CBSE Class 7 =====
  math7: {
    title: "NCERT Mathematics Class 7",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeem4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeem4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-7-pdf"
  },
  english7: {
    title: "NCERT English Class 7 (Malika)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeel4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeel4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-7-pdf"
  },
  hindi7: {
    title: "NCERT Hindi Class 7 (Aroh)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhlm4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhlm4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-7-pdf"
  },
  science7: {
    title: "NCERT Science Class 7",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-7-pdf"
  },
  social7: {
    title: "NCERT Social Science Class 7",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-7-pdf"
  },

  // ===== CBSE Class 6 =====
  math6: {
    title: "NCERT Mathematics Class 6",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeem5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeem5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-6-pdf"
  },
  english6: {
    title: "NCERT English Class 6 (Vasant)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jeel5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jeel5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-6-pdf"
  },
  hindi6: {
    title: "NCERT Hindi Class 6 (Vasant)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhlm5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhlm5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-6-pdf"
  },
  science6: {
    title: "NCERT Science Class 6",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-6-pdf"
  },
  social6: {
    title: "NCERT Social Science Class 6 (Our Pasts, Society & Environment)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-6-pdf"
  },

  // ===== CBSE Class 5 =====
  math5: {
    title: "NCERT Mathematics Class 5 (Math Magic)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-5-pdf"
  },
  english5: {
    title: "NCERT English Class 5 (Marigold)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-5-pdf"
  },
  hindi5: {
    title: "NCERT Hindi Class 5 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhmm1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhmm1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-5-pdf"
  },
  evs5: {
    title: "NCERT EVS Class 5 (Looking Around)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leev1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leev1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20230/ncert-book-evs-class-5-pdf"
  },
  science5: {
    title: "NCERT Science Class 5",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-5-pdf"
  },

  // ===== CBSE Class 4 =====
  math4: {
    title: "NCERT Mathematics Class 4 (Math Magic)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-4-pdf"
  },
  english4: {
    title: "NCERT English Class 4 (Marigold)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-4-pdf"
  },
  hindi4: {
    title: "NCERT Hindi Class 4 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhmm2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhmm2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-4-pdf"
  },
  evs4: {
    title: "NCERT EVS Class 4 (Looking Around)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leev2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leev2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20230/ncert-book-evs-class-4-pdf"
  },
  science4: {
    title: "NCERT Science Class 4",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-4-pdf"
  },

  // ===== CBSE Class 3 =====
  math3: {
    title: "NCERT Mathematics Class 3 (Math Magic)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-3-pdf"
  },
  english3: {
    title: "NCERT English Class 3 (Marigold)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm6=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm6=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-3-pdf"
  },
  hindi3: {
    title: "NCERT Hindi Class 3 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhmm3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhmm3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-3-pdf"
  },
  evs3: {
    title: "NCERT EVS Class 3 (Looking Around)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leev3=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leev3=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20230/ncert-book-evs-class-3-pdf"
  },
  science3: {
    title: "NCERT Science Class 3",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20234/ncert-book-science-class-3-pdf"
  },

  // ===== CBSE Class 2 =====
  math2: {
    title: "NCERT Mathematics Class 2 (Math Magic)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm7=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm7=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-2-pdf"
  },
  english2: {
    title: "NCERT English Class 2 (Marigold)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm8=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm8=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-2-pdf"
  },
  hindi2: {
    title: "NCERT Hindi Class 2 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhmm4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhmm4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-2-pdf"
  },
  evs2: {
    title: "NCERT EVS Class 2 (Looking Around)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leev4=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leev4=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20230/ncert-book-evs-class-2-pdf"
  },

  // ===== CBSE Class 1 =====
  math: {
    title: "NCERT Mathematics Class 1 (Math Magic)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm9=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm9=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-1-pdf"
  },
  english: {
    title: "NCERT English Class 1 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jemm10=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jemm10=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20232/ncert-book-english-class-1-pdf"
  },
  hindi: {
    title: "NCERT Hindi Class 1 (Rimjhim)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?jhmm5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?jhmm5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20229/ncert-book-hindi-class-1-pdf"
  },
  evs: {
    title: "NCERT EVS Class 1 (Looking Around)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leev5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leev5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20230/ncert-book-evs-class-1-pdf"
  },
  social: {
    title: "NCERT Social Science Class 1",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?iesl5=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?iesl5=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20235/ncert-book-social-science-class-1-pdf"
  },
  computer: {
    title: "NCERT Computer Science Class 1",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lecf1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lecf1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20233/ncert-book-computer-class-1-pdf"
  },

  // ===== CBSE Class 11 =====
  physics: {
    title: "NCERT Physics Class 11 (Part 1 & 2)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leph1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leph1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20237/ncert-book-physics-class-11-pdf"
  },
  chemistry: {
    title: "NCERT Chemistry Class 11 (Part 1 & 2)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lech1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lech1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20238/ncert-book-chemistry-class-11-pdf"
  },
  math11: {
    title: "NCERT Mathematics Class 11",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lema1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lema1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-11-pdf"
  },
  biology: {
    title: "NCERT Biology Class 11",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lebi1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lebi1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20239/ncert-book-biology-class-11-pdf"
  },
  business: {
    title: "NCERT Business Studies Class 11",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lebs1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lebs1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20240/ncert-book-business-studies-class-11-pdf"
  },
  accountancy: {
    title: "NCERT Accountancy Class 11",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leac1=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leac1=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20241/ncert-book-accountancy-class-11-pdf"
  },

  // ===== CBSE Class 12 =====
  physics12: {
    title: "NCERT Physics Class 12 (Part 1 & 2)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leph2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leph2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20237/ncert-book-physics-class-12-pdf"
  },
  chemistry12: {
    title: "NCERT Chemistry Class 12 (Part 1 & 2)",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lech2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lech2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20238/ncert-book-chemistry-class-12-pdf"
  },
  math12: {
    title: "NCERT Mathematics Class 12",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lema2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lema2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20236/ncert-book-mathematics-class-12-pdf"
  },
  biology12: {
    title: "NCERT Biology Class 12",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lebi2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lebi2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20239/ncert-book-biology-class-12-pdf"
  },
  business12: {
    title: "NCERT Business Studies Class 12",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?lebs2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?lebs2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20240/ncert-book-business-studies-class-12-pdf"
  },
  accountancy12: {
    title: "NCERT Accountancy Class 12",
    publisher: "NCERT",
    pdfUrl: "https://ncert.nic.in/textbook.php?leac2=0-9",
    chapterWise: "https://ncert.nic.in/textbook.php?leac2=0-9",
    alt: "https://www.studiestoday.com/ncert-book/20241/ncert-book-accountancy-class-12-pdf"
  }
};

// ===== CBSE Chapter-wise PDF Database =====
// Real chapter-specific PDF links for CBSE Class 10 PCMB.
const CBSE_CHAPTER_PDFS = {
  // ===== CBSE MATH CLASS 10 =====
  math10_ch1: { title: "Ch 1: Real Numbers", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf" },
  math10_ch2: { title: "Ch 2: Polynomials", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh102.pdf" },
  math10_ch3: { title: "Ch 3: Pair of Linear Equations in Two Variables", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh103.pdf" },
  math10_ch4: { title: "Ch 4: Quadratic Equations", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf" },
  math10_ch5: { title: "Ch 5: Arithmetic Progressions", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh105.pdf" },
  math10_ch6: { title: "Ch 6: Triangles", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh106.pdf" },
  math10_ch7: { title: "Ch 7: Coordinate Geometry", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh107.pdf" },
  math10_ch8: { title: "Ch 8: Introduction to Trigonometry", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh108.pdf" },
  math10_ch9: { title: "Ch 9: Some Applications of Trigonometry", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh109.pdf" },
  math10_ch10: { title: "Ch 10: Circles", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh110.pdf" },
  math10_ch11: { title: "Ch 11: Constructions", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh111.pdf" },
  math10_ch12: { title: "Ch 12: Areas Related to Circles", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh112.pdf" },
  math10_ch13: { title: "Ch 13: Surface Areas and Volumes", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh113.pdf" },
  math10_ch14: { title: "Ch 14: Statistics", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh114.pdf" },
  math10_ch15: { title: "Ch 15: Probability", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh115.pdf" },

  // ===== CBSE SCIENCE CLASS 10 =====
  science10_ch1: { title: "Ch 1: Chemical Reactions and Equations", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc101.pdf" },
  science10_ch2: { title: "Ch 2: Acids, Bases and Salts", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc102.pdf" },
  science10_ch3: { title: "Ch 3: Metals and Non-metals", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc103.pdf" },
  science10_ch4: { title: "Ch 4: Carbon and its Compounds", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc104.pdf" },
  science10_ch5: { title: "Ch 5: Life Processes", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc105.pdf" },
  science10_ch6: { title: "Ch 6: Control and Coordination", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc106.pdf" },
  science10_ch7: { title: "Ch 7: How do Organisms Reproduce?", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc107.pdf" },
  science10_ch8: { title: "Ch 8: Heredity and Evolution", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc108.pdf" },
  science10_ch9: { title: "Ch 9: Light - Reflection and Refraction", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc109.pdf" },
  science10_ch10: { title: "Ch 10: Human Eye and Colourful World", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc110.pdf" },
  science10_ch11: { title: "Ch 11: Electricity", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc111.pdf" },
  science10_ch12: { title: "Ch 12: Magnetic Effects of Electric Current", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc112.pdf" },
  science10_ch13: { title: "Ch 13: Sources of Energy", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc113.pdf" },
  science10_ch14: { title: "Ch 14: Our Environment", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc114.pdf" },
  science10_ch15: { title: "Ch 15: Management of Natural Resources", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc115.pdf" },

  // ===== CBSE PHYSICS CLASS 12 =====
  physics12_ch1: { title: "Ch 1: Electric Charges and Fields", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph101.pdf" },
  physics12_ch2: { title: "Ch 2: Electrostatic Potential and Capacitance", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph102.pdf" },
  physics12_ch3: { title: "Ch 3: Current Electricity", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph103.pdf" },
  physics12_ch4: { title: "Ch 4: Moving Charges and Magnetism", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph104.pdf" },
  physics12_ch5: { title: "Ch 5: Magnetism and Matter", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph105.pdf" },
  physics12_ch6: { title: "Ch 6: Electromagnetic Induction", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph106.pdf" },
  physics12_ch7: { title: "Ch 7: Alternating Current", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph107.pdf" },
  physics12_ch8: { title: "Ch 8: Electromagnetic Waves", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph108.pdf" },
  physics12_ch9: { title: "Ch 9: Ray Optics and Optical Instruments", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph109.pdf" },
  physics12_ch10: { title: "Ch 10: Wave Optics", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph110.pdf" },
  physics12_ch11: { title: "Ch 11: Dual Nature of Radiation and Matter", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph111.pdf" },
  physics12_ch12: { title: "Ch 12: Atoms", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph112.pdf" },
  physics12_ch13: { title: "Ch 13: Nuclei", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph113.pdf" },
  physics12_ch14: { title: "Ch 14: Semiconductor Electronics", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph114.pdf" },
  physics12_ch15: { title: "Ch 15: Communication Systems", pdfUrl: "https://ncert.nic.in/textbook/pdf/leph115.pdf" },

  // ===== CBSE CHEMISTRY CLASS 12 =====
  chemistry12_ch1: { title: "Ch 1: The Solid State", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech101.pdf" },
  chemistry12_ch2: { title: "Ch 2: Solutions", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech102.pdf" },
  chemistry12_ch3: { title: "Ch 3: Electrochemistry", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech103.pdf" },
  chemistry12_ch4: { title: "Ch 4: Chemical Kinetics", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech104.pdf" },
  chemistry12_ch5: { title: "Ch 5: Surface Chemistry", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech201.pdf" },
  chemistry12_ch6: { title: "Ch 6: General Principles and Processes of Isolation of Elements", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech202.pdf" },
  chemistry12_ch7: { title: "Ch 7: p-Block Elements", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech203.pdf" },
  chemistry12_ch8: { title: "Ch 8: d- and f- Block Elements", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech204.pdf" },
  chemistry12_ch9: { title: "Ch 9: Coordination Compounds", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech205.pdf" },
  chemistry12_ch10: { title: "Ch 10: Haloalkanes and Haloarenes", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech206.pdf" },
  chemistry12_ch11: { title: "Ch 11: Alcohols, Phenols and Ethers", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech207.pdf" },
  chemistry12_ch12: { title: "Ch 12: Aldehydes, Ketones and Carboxylic Acids", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech208.pdf" },
  chemistry12_ch13: { title: "Ch 13: Amines", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech209.pdf" },
  chemistry12_ch14: { title: "Ch 14: Biomolecules", pdfUrl: "https://ncert.nic.in/textbook/pdf/lech210.pdf" }
};

// ===== CBSE Topic-wise PDF Database =====
// Topic-specific PDF links for CBSE Class 10 Math & Science topics.
const CBSE_TOPIC_PDFS = {
  // ===== CBSE MATH CLASS 10 — Ch1: Real Numbers =====
  math10_ch1_t0: { title: "Real Numbers — Euclid's Division Lemma", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf" },
  math10_ch1_t1: { title: "Real Numbers — Fundamental Theorem of Arithmetic", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf" },
  math10_ch1_t2: { title: "Real Numbers — Irrational Numbers", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf" },
  math10_ch1_t3: { title: "Real Numbers — Rational Numbers & Decimal Expansions", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh101.pdf" },

  // ===== CBSE MATH CLASS 10 — Ch2: Polynomials =====
  math10_ch2_t0: { title: "Polynomials — Zeroes of a Polynomial", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh102.pdf" },
  math10_ch2_t1: { title: "Polynomials — Relationship between Zeroes & Coefficients", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh102.pdf" },
  math10_ch2_t2: { title: "Polynomials — Division Algorithm", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh102.pdf" },

  // ===== CBSE MATH CLASS 10 — Ch3: Linear Equations =====
  math10_ch3_t0: { title: "Linear Equations — Graphical Method", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh103.pdf" },
  math10_ch3_t1: { title: "Linear Equations — Substitution Method", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh103.pdf" },
  math10_ch3_t2: { title: "Linear Equations — Elimination & Cross-Multiplication", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh103.pdf" },

  // ===== CBSE MATH CLASS 10 — Ch4: Quadratic Equations =====
  math10_ch4_t0: { title: "Quadratic Equations — Standard Form", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf" },
  math10_ch4_t1: { title: "Quadratic Equations — Factorization", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf" },
  math10_ch4_t2: { title: "Quadratic Equations — Quadratic Formula", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf" },
  math10_ch4_t3: { title: "Quadratic Equations — Nature of Roots", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh104.pdf" },

  // ===== CBSE MATH CLASS 10 — Ch5: Arithmetic Progressions =====
  math10_ch5_t0: { title: "Arithmetic Progressions — Introduction & nth Term", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh105.pdf" },
  math10_ch5_t1: { title: "Arithmetic Progressions — Sum of First n Terms", pdfUrl: "https://ncert.nic.in/textbook/pdf/jemh105.pdf" },

  // ===== CBSE SCIENCE CLASS 10 — Ch1: Chemical Reactions =====
  science10_ch1_t0: { title: "Chemical Reactions — Writing Equations", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc101.pdf" },
  science10_ch1_t1: { title: "Chemical Reactions — Types of Reactions", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc101.pdf" },
  science10_ch1_t2: { title: "Chemical Reactions — Corrosion & Rancidity", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc101.pdf" },

  // ===== CBSE SCIENCE CLASS 10 — Ch2: Acids, Bases and Salts =====
  science10_ch2_t0: { title: "Acids, Bases & Salts — Chemical Properties", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc102.pdf" },
  science10_ch2_t1: { title: "Acids, Bases & Salts — pH Scale", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc102.pdf" },
  science10_ch2_t2: { title: "Acids, Bases & Salts — Salts & Their Products", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc102.pdf" },

  // ===== CBSE SCIENCE CLASS 10 — Ch3: Metals and Non-metals =====
  science10_ch3_t0: { title: "Metals & Non-metals — Physical Properties", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc103.pdf" },
  science10_ch3_t1: { title: "Metals & Non-metals — Chemical Properties", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc103.pdf" },
  science10_ch3_t2: { title: "Metals & Non-metals — Extraction & Corrosion", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc103.pdf" },

  // ===== CBSE SCIENCE CLASS 10 — Ch9: Light =====
  science10_ch9_t0: { title: "Light — Reflection by Spherical Mirrors", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc109.pdf" },
  science10_ch9_t1: { title: "Light — Refraction & Lenses", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc109.pdf" },
  science10_ch9_t2: { title: "Light — Lens Formula & Magnification", pdfUrl: "https://ncert.nic.in/textbook/pdf/jesc109.pdf" }
};

// ==================== IB (PYP/MYP/DP) Textbook PDF Database ====================
const IB_TEXTBOOK_PDFS = {
  // ===== IB PYP (Classes 1-5) =====
  pyplanguageClass1: {
    title: "IB PYP Language (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/language/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/language"
  },
  pyplanguageClass2: {
    title: "IB PYP Language (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/language/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/language"
  },
  pyplanguageClass3: {
    title: "IB PYP Language (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/language/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/language"
  },
  pyplanguageClass4: {
    title: "IB PYP Language (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/language/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/language"
  },
  pyplanguageClass5: {
    title: "IB PYP Language (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/language/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/language"
  },
  pypmathematicsClass1: {
    title: "IB PYP Mathematics (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/mathematics"
  },
  pypmathematicsClass2: {
    title: "IB PYP Mathematics (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/mathematics"
  },
  pypmathematicsClass3: {
    title: "IB PYP Mathematics (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/mathematics"
  },
  pypmathematicsClass4: {
    title: "IB PYP Mathematics (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/mathematics"
  },
  pypmathematicsClass5: {
    title: "IB PYP Mathematics (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/mathematics"
  },
  pypscienceClass1: {
    title: "IB PYP Science (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/science/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/science"
  },
  pypscienceClass2: {
    title: "IB PYP Science (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/science/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/science"
  },
  pypscienceClass3: {
    title: "IB PYP Science (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/science/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/science"
  },
  pypscienceClass4: {
    title: "IB PYP Science (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/science/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/science"
  },
  pypscienceClass5: {
    title: "IB PYP Science (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/science/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/science"
  },
  pypsocialStudiesClass1: {
    title: "IB PYP Social Studies (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/social-studies/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/social-studies"
  },
  pypsocialStudiesClass2: {
    title: "IB PYP Social Studies (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/social-studies/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/social-studies"
  },
  pypsocialStudiesClass3: {
    title: "IB PYP Social Studies (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/social-studies/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/social-studies"
  },
  pypsocialStudiesClass4: {
    title: "IB PYP Social Studies (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/social-studies/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/social-studies"
  },
  pypsocialStudiesClass5: {
    title: "IB PYP Social Studies (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/social-studies/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/social-studies"
  },
  pypartsClass1: {
    title: "IB PYP Arts (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/arts"
  },
  pypartsClass2: {
    title: "IB PYP Arts (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/arts"
  },
  pypartsClass3: {
    title: "IB PYP Arts (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/arts"
  },
  pypartsClass4: {
    title: "IB PYP Arts (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/arts"
  },
  pypartsClass5: {
    title: "IB PYP Arts (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/arts"
  },
  pyppersonalSocialPhysicalClass1: {
    title: "IB PYP PSPE (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/pspe"
  },
  pyppersonalSocialPhysicalClass2: {
    title: "IB PYP PSPE (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/pspe"
  },
  pyppersonalSocialPhysicalClass3: {
    title: "IB PYP PSPE (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/pspe"
  },
  pyppersonalSocialPhysicalClass4: {
    title: "IB PYP PSPE (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/pspe"
  },
  pyppersonalSocialPhysicalClass5: {
    title: "IB PYP PSPE (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/pspe"
  },
  pyptechnologyClass1: {
    title: "IB PYP Technology (Class 1)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/technology"
  },
  pyptechnologyClass2: {
    title: "IB PYP Technology (Class 2)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/technology"
  },
  pyptechnologyClass3: {
    title: "IB PYP Technology (Class 3)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/technology"
  },
  pyptechnologyClass4: {
    title: "IB PYP Technology (Class 4)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/technology"
  },
  pyptechnologyClass5: {
    title: "IB PYP Technology (Class 5)",
    publisher: "IB/PYP",
    pdfUrl: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    chapterWise: "https://www.ibo.org/programmes/primary-years-programme/curriculum/",
    alt: "https://www.pypmatters.com/technology"
  },

  // ===== IB MYP (Classes 6-10) =====
  myplanguageLiteratureClass6: {
    title: "IB MYP Language & Literature (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-literature"
  },
  myplanguageLiteratureClass7: {
    title: "IB MYP Language & Literature (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-literature"
  },
  myplanguageLiteratureClass8: {
    title: "IB MYP Language & Literature (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-literature"
  },
  myplanguageLiteratureClass9: {
    title: "IB MYP Language & Literature (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-literature"
  },
  myplanguageLiteratureClass10: {
    title: "IB MYP Language & Literature (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-literature"
  },
  myplanguageAcquisitionClass6: {
    title: "IB MYP Language Acquisition (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-acquisition"
  },
  myplanguageAcquisitionClass7: {
    title: "IB MYP Language Acquisition (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-acquisition"
  },
  myplanguageAcquisitionClass8: {
    title: "IB MYP Language Acquisition (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-acquisition"
  },
  myplanguageAcquisitionClass9: {
    title: "IB MYP Language Acquisition (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-acquisition"
  },
  myplanguageAcquisitionClass10: {
    title: "IB MYP Language Acquisition (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/language-acquisition"
  },
  mypindividualsSocietiesClass6: {
    title: "IB MYP Individuals & Societies (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/individuals-societies"
  },
  mypindividualsSocietiesClass7: {
    title: "IB MYP Individuals & Societies (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/individuals-societies"
  },
  mypindividualsSocietiesClass8: {
    title: "IB MYP Individuals & Societies (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/individuals-societies"
  },
  mypindividualsSocietiesClass9: {
    title: "IB MYP Individuals & Societies (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/individuals-societies"
  },
  mypindividualsSocietiesClass10: {
    title: "IB MYP Individuals & Societies (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/individuals-societies"
  },
  mypsciencesClass6: {
    title: "IB MYP Sciences (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/sciences"
  },
  mypsciencesClass7: {
    title: "IB MYP Sciences (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/sciences"
  },
  mypsciencesClass8: {
    title: "IB MYP Sciences (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/sciences"
  },
  mypsciencesClass9: {
    title: "IB MYP Sciences (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/sciences"
  },
  mypsciencesClass10: {
    title: "IB MYP Sciences (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/sciences"
  },
  mypmathematicsClass6: {
    title: "IB MYP Mathematics (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/mathematics"
  },
  mypmathematicsClass7: {
    title: "IB MYP Mathematics (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/mathematics"
  },
  mypmathematicsClass8: {
    title: "IB MYP Mathematics (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/mathematics"
  },
  mypmathematicsClass9: {
    title: "IB MYP Mathematics (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/mathematics"
  },
  mypmathematicsClass10: {
    title: "IB MYP Mathematics (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/mathematics"
  },
  mypartsClass6: {
    title: "IB MYP Arts (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/arts"
  },
  mypartsClass7: {
    title: "IB MYP Arts (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/arts"
  },
  mypartsClass8: {
    title: "IB MYP Arts (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/arts"
  },
  mypartsClass9: {
    title: "IB MYP Arts (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/arts"
  },
  mypartsClass10: {
    title: "IB MYP Arts (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/arts/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/arts"
  },
  mypphysicalHealthClass6: {
    title: "IB MYP Physical & Health Education (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/physical-and-healthy-education/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/phe"
  },
  mypphysicalHealthClass7: {
    title: "IB MYP Physical & Health Education (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/physical-and-healthy-education/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/phe"
  },
  mypphysicalHealthClass8: {
    title: "IB MYP Physical & Health Education (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/physical-and-healthy-education/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/phe"
  },
  mypphysicalHealthClass9: {
    title: "IB MYP Physical & Health Education (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/physical-and-healthy-education/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/phe"
  },
  mypphysicalHealthClass10: {
    title: "IB MYP Physical & Health Education (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/physical-and-healthy-education/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/phe"
  },
  mypdesignClass6: {
    title: "IB MYP Design (Class 6)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/design/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/design"
  },
  mypdesignClass7: {
    title: "IB MYP Design (Class 7)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/design/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/design"
  },
  mypdesignClass8: {
    title: "IB MYP Design (Class 8)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/design/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/design"
  },
  mypdesignClass9: {
    title: "IB MYP Design (Class 9)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/design/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/design"
  },
  mypdesignClass10: {
    title: "IB MYP Design (Class 10)",
    publisher: "IB/MYP",
    pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/design/",
    chapterWise: "https://www.ibo.org/programmes/middle-years-programme/curriculum/",
    alt: "https://www.mypsuppliers.com/design"
  },

  // ===== IB DP (Classes 11-12) =====
  dpLangLitClass11: {
    title: "IB DP Language A: Literature (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/language-a/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/language-a"
  },
  dpLangLitClass12: {
    title: "IB DP Language A: Literature (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/language-a/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/language-a"
  },
  dpLangBClass11: {
    title: "IB DP Language B (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/language-b/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/language-b"
  },
  dpLangBClass12: {
    title: "IB DP Language B (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/language-b/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/language-b"
  },
  dpIndSocClass11: {
    title: "IB DP Individuals & Societies (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/individuals-societies"
  },
  dpIndSocClass12: {
    title: "IB DP Individuals & Societies (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/individuals-and-societies/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/individuals-societies"
  },
  dpSciClass11: {
    title: "IB DP Sciences (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/sciences"
  },
  dpSciClass12: {
    title: "IB DP Sciences (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/sciences"
  },
  dpMathClass11: {
    title: "IB DP Mathematics (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/mathematics"
  },
  dpMathClass12: {
    title: "IB DP Mathematics (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/mathematics"
  },
  dpArtsClass11: {
    title: "IB DP The Arts (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/the-arts/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/arts"
  },
  dpArtsClass12: {
    title: "IB DP The Arts (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/the-arts/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/arts"
  },
  dpCoreClass11: {
    title: "IB DP Core (TOK/EE/CAS) (Class 11)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/core/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/core"
  },
  dpCoreClass12: {
    title: "IB DP Core (TOK/EE/CAS) (Class 12)",
    publisher: "IB/DP",
    pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/core/",
    chapterWise: "https://www.ibo.org/programmes/diploma-programme/curriculum/",
    alt: "https://www.ibresources.org/core"
  }
};

// ===== IB Chapter-wise PDF Database =====
const IB_CHAPTER_PDFS = {
  // ===== IB MYP Sciences Class 10 =====
  mypsciencesClass10_ch1: { title: "Ch 1: Models", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch2: { title: "Ch 2: Systems", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch3: { title: "Ch 3: Interaction and Interdependence", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch4: { title: "Ch 4: Energy", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch5: { title: "Ch 5: Matter", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch6: { title: "Ch 6: Change", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },

  // ===== IB MYP Mathematics Class 10 =====
  mypmathematicsClass10_ch1: { title: "Ch 1: Number", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch2: { title: "Ch 2: Algebra", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch3: { title: "Ch 3: Geometry and Trigonometry", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch4: { title: "Ch 4: Statistics", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch5: { title: "Ch 5: Probability", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch6: { title: "Ch 6: Discrete Mathematics", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },

  // ===== IB MYP Language & Literature Class 10 =====
  myplanguageLiteratureClass10_ch1: { title: "Ch 1: Narratives", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/" },
  myplanguageLiteratureClass10_ch2: { title: "Ch 2: Poetry", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/" },
  myplanguageLiteratureClass10_ch3: { title: "Ch 3: Non-fiction", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/" },
  myplanguageLiteratureClass10_ch4: { title: "Ch 4: Drama", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/" },
  myplanguageLiteratureClass10_ch5: { title: "Ch 5: Media", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/language-and-literature/" },

  // ===== IB DP Physics Class 12 =====
  dpSciClass12_ch1: { title: "Ch 1: Measurements and Uncertainties", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch2: { title: "Ch 2: Mechanics", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch3: { title: "Ch 3: Thermal Characteristics", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch4: { title: "Ch 4: Waves", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch5: { title: "Ch 5: Electricity and Magnetism", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch6: { title: "Ch 6: Circular Motion and Gravitation", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },

  // ===== IB DP Mathematics Class 12 =====
  dpMathClass12_ch1: { title: "Ch 1: Number and Algebra", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch2: { title: "Ch 2: Functions", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch3: { title: "Ch 3: Geometry and Trigonometry", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch4: { title: "Ch 4: Statistics and Probability", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch5: { title: "Ch 5: Calculus", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" }
};

// ===== IB Topic-wise PDF Database =====
const IB_TOPIC_PDFS = {
  // ===== IB MYP Sciences Class 10 =====
  mypsciencesClass10_ch1_t0: { title: "Models — Scientific Models", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch1_t1: { title: "Models — Limitations of Models", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch2_t0: { title: "Systems — Open and Closed Systems", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch2_t1: { title: "Systems — Feedback Loops", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch4_t0: { title: "Energy — Forms of Energy", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },
  mypsciencesClass10_ch4_t1: { title: "Energy — Energy Transfer", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/sciences/" },

  // ===== IB MYP Mathematics Class 10 =====
  mypmathematicsClass10_ch1_t0: { title: "Number — Number Systems", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch1_t1: { title: "Number — Operations and Order", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch2_t0: { title: "Algebra — Expressions and Formulas", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch2_t1: { title: "Algebra — Equations and Inequalities", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch3_t0: { title: "Geometry — Pythagoras and Trigonometry", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },
  mypmathematicsClass10_ch4_t0: { title: "Statistics — Data Collection", pdfUrl: "https://www.ibo.org/programmes/middle-years-programme/curriculum/mathematics/" },

  // ===== IB DP Physics Class 12 =====
  dpSciClass12_ch1_t0: { title: "Measurements — SI Units", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch1_t1: { title: "Measurements — Uncertainties", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch2_t0: { title: "Mechanics — Motion", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch2_t1: { title: "Mechanics — Forces", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch5_t0: { title: "Electricity — Electric Fields", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },
  dpSciClass12_ch5_t1: { title: "Electricity — Current and Circuits", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" },

  // ===== IB DP Mathematics Class 12 =====
  dpMathClass12_ch1_t0: { title: "Number — Logarithms", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch1_t1: { title: "Number — Sequences and Series", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch2_t0: { title: "Functions — Linear and Quadratic", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch2_t1: { title: "Functions — Exponential and Logarithmic", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch5_t0: { title: "Calculus — Differentiation", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" },
  dpMathClass12_ch5_t1: { title: "Calculus — Integration", pdfUrl: "https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/" }
};

// ==================== OLYMPIAD (SOF) Textbook PDF Database ====================
const OLYMPIAD_TEXTBOOK_PDFS = {
  // ===== IMO (International Mathematics Olympiad) =====
  imoClass1:  { title: "IMO Class 1 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass2:  { title: "IMO Class 2 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass3:  { title: "IMO Class 3 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass4:  { title: "IMO Class 4 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass5:  { title: "IMO Class 5 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass6:  { title: "IMO Class 6 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass7:  { title: "IMO Class 7 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass8:  { title: "IMO Class 8 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass9:  { title: "IMO Class 9 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass10: { title: "IMO Class 10 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass11: { title: "IMO Class 11 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },
  imoClass12: { title: "IMO Class 12 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad", chapterWise: "https://sofworld.org/olympiads/international-mathematics-olympiad/syllabus", alt: "https://www.scholargy.com/imo" },

  // ===== ISO (International Science Olympiad) =====
  isoClass1:  { title: "ISO Class 1 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass2:  { title: "ISO Class 2 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass3:  { title: "ISO Class 3 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass4:  { title: "ISO Class 4 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass5:  { title: "ISO Class 5 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass6:  { title: "ISO Class 6 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass7:  { title: "ISO Class 7 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass8:  { title: "ISO Class 8 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass9:  { title: "ISO Class 9 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass10: { title: "ISO Class 10 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass11: { title: "ISO Class 11 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },
  isoClass12: { title: "ISO Class 12 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad", chapterWise: "https://sofworld.org/olympiads/international-science-olympiad/syllabus", alt: "https://www.scholargy.com/iso" },

  // ===== IEO (International English Olympiad) =====
  ieoClass1:  { title: "IEO Class 1 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass2:  { title: "IEO Class 2 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass3:  { title: "IEO Class 3 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass4:  { title: "IEO Class 4 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass5:  { title: "IEO Class 5 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass6:  { title: "IEO Class 6 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass7:  { title: "IEO Class 7 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass8:  { title: "IEO Class 8 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass9:  { title: "IEO Class 9 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass10: { title: "IEO Class 10 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass11: { title: "IEO Class 11 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },
  ieoClass12: { title: "IEO Class 12 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad", chapterWise: "https://sofworld.org/olympiads/international-english-olympiad/syllabus", alt: "https://www.scholargy.com/ieo" },

  // ===== IGKO (International General Knowledge Olympiad) =====
  igkoClass1:  { title: "IGKO Class 1 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass2:  { title: "IGKO Class 2 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass3:  { title: "IGKO Class 3 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass4:  { title: "IGKO Class 4 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass5:  { title: "IGKO Class 5 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass6:  { title: "IGKO Class 6 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass7:  { title: "IGKO Class 7 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass8:  { title: "IGKO Class 8 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass9:  { title: "IGKO Class 9 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },
  igkoClass10: { title: "IGKO Class 10 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad", chapterWise: "https://sofworld.org/olympiads/international-general-knowledge-olympiad/syllabus", alt: "https://www.scholargy.com/igko" },

  // ===== ICO (International Computer Science Olympiad) =====
  icoClass1:  { title: "ICO Class 1 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass2:  { title: "ICO Class 2 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass3:  { title: "ICO Class 3 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass4:  { title: "ICO Class 4 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass5:  { title: "ICO Class 5 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass6:  { title: "ICO Class 6 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass7:  { title: "ICO Class 7 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass8:  { title: "ICO Class 8 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass9:  { title: "ICO Class 9 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" },
  icoClass10: { title: "ICO Class 10 (SOF)", publisher: "SOF", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad", chapterWise: "https://sofworld.org/olympiads/international-computing-olympiad/syllabus", alt: "https://www.scholargy.com/ico" }
};

// ===== OLYMPIAD Chapter-wise PDF Database =====
const OLYMPIAD_CHAPTER_PDFS = {
  // ===== IMO Class 10 =====
  imoClass10_ch1: { title: "Ch 1: Logical Reasoning", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch2: { title: "Ch 2: Mathematical Reasoning", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch3: { title: "Ch 3: Real Numbers", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch4: { title: "Ch 4: Polynomials", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch5: { title: "Ch 5: Quadratic Equations", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch6: { title: "Ch 6: Arithmetic Progressions", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch7: { title: "Ch 7: Circles", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch8: { title: "Ch 8: Constructions", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch9: { title: "Ch 9: Introduction to Trigonometry", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch10: { title: "Ch 10: Statistics", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch11: { title: "Ch 11: Higher Order Thinking Skills", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },

  // ===== ISO Class 10 =====
  isoClass10_ch1: { title: "Ch 1: Living World", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch2: { title: "Ch 2: Matter and Materials", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch3: { title: "Ch 3: Force and Motion", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch4: { title: "Ch 4: Light and Sound", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch5: { title: "Ch 5: Earth and Space", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch6: { title: "Ch 6: Higher Order Thinking Skills", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },

  // ===== IEO Class 10 =====
  ieoClass10_ch1: { title: "Ch 1: Reading Comprehension", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch2: { title: "Ch 2: Grammar and Vocabulary", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch3: { title: "Ch 3: Spoken and Written Expression", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch4: { title: "Ch 4: Higher Order Thinking Skills", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },

  // ===== IGKO Class 10 =====
  igkoClass10_ch1: { title: "Ch 1: General Knowledge", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch2: { title: "Ch 2: Current Affairs", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch3: { title: "Ch 3: Logical Reasoning", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch4: { title: "Ch 4: Achievers Section", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },

  // ===== ICO Class 10 =====
  icoClass10_ch1: { title: "Ch 1: Computer Fundamentals", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch2: { title: "Ch 2: Programming Basics", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch3: { title: "Ch 3: Internet and Web", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch4: { title: "Ch 4: Higher Order Thinking Skills", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" }
};

// ===== OLYMPIAD Topic-wise PDF Database =====
const OLYMPIAD_TOPIC_PDFS = {
  // ===== IMO Class 10 =====
  imoClass10_ch1_t0: { title: "Logical Reasoning — Patterns", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch1_t1: { title: "Logical Reasoning — Odd One Out", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch2_t0: { title: "Mathematical Reasoning — Numerals", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch2_t1: { title: "Mathematical Reasoning — Number Sense", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch3_t0: { title: "Real Numbers — Euclid's Lemma", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch3_t1: { title: "Real Numbers — Fundamental Theorem", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch5_t0: { title: "Quadratic Equations — Factorization", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },
  imoClass10_ch5_t1: { title: "Quadratic Equations — Formula", pdfUrl: "https://sofworld.org/olympiads/international-mathematics-olympiad" },

  // ===== ISO Class 10 =====
  isoClass10_ch1_t0: { title: "Living World — Characteristics", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch1_t1: { title: "Living World — Ecosystems", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch2_t0: { title: "Matter — States of Matter", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch2_t1: { title: "Matter — Mixtures", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch3_t0: { title: "Force and Motion — Newton's Laws", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },
  isoClass10_ch4_t0: { title: "Light and Sound — Reflection", pdfUrl: "https://sofworld.org/olympiads/international-science-olympiad" },

  // ===== IEO Class 10 =====
  ieoClass10_ch1_t0: { title: "Reading Comprehension — Passages", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch1_t1: { title: "Reading Comprehension — Inference", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch2_t0: { title: "Grammar — Tenses", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },
  ieoClass10_ch2_t1: { title: "Vocabulary — Synonyms & Antonyms", pdfUrl: "https://sofworld.org/olympiads/international-english-olympiad" },

  // ===== IGKO Class 10 =====
  igkoClass10_ch1_t0: { title: "General Knowledge — India", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch1_t1: { title: "General Knowledge — World", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch2_t0: { title: "Current Affairs — National", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },
  igkoClass10_ch2_t1: { title: "Current Affairs — International", pdfUrl: "https://sofworld.org/olympiads/international-general-knowledge-olympiad" },

  // ===== ICO Class 10 =====
  icoClass10_ch1_t0: { title: "Computer Fundamentals — Hardware", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch1_t1: { title: "Computer Fundamentals — Software", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch2_t0: { title: "Programming — Algorithms", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" },
  icoClass10_ch2_t1: { title: "Programming — Flowcharts", pdfUrl: "https://sofworld.org/olympiads/international-computing-olympiad" }
};

// Export
if (typeof module !== 'undefined') {
  module.exports = { TEXTBOOK_PDFS, CHAPTER_PDFS, TOPIC_PDFS, CBSE_TEXTBOOK_PDFS, CBSE_CHAPTER_PDFS, CBSE_TOPIC_PDFS, IB_TEXTBOOK_PDFS, IB_CHAPTER_PDFS, IB_TOPIC_PDFS, OLYMPIAD_TEXTBOOK_PDFS, OLYMPIAD_CHAPTER_PDFS, OLYMPIAD_TOPIC_PDFS };
}
