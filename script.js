// Islamic Wisdom Database
const wisdomDatabase = {
  anxiety: {
    empathy: "It's completely natural to feel anxious when uncertainty surrounds you.",
    comfort: {
      source: "Quran 94:5-6",
      text: "\"For indeed, with hardship comes ease. Indeed, with hardship comes ease.\""
    },
    dua: {
      arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      transliteration: "Hasbunallahu wa ni'mal wakeel",
      meaning: "Allah is sufficient for us, and He is the best Disposer of affairs."
    },
    practical: "Take five deep breaths right now. With each exhale, say 'Alhamdulillah' and trust that Allah's plan is unfolding perfectly."
  },
  
  guilt: {
    empathy: "Feeling remorse shows the beauty of your conscience and your desire to do better.",
    comfort: {
      source: "Hadith Qudsi",
      text: "\"O son of Adam, as long as you call upon Me and ask of Me, I shall forgive you for what you have done, and I shall not mind.\""
    },
    dua: {
      arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
      transliteration: "Astaghfirullah al-'Azeem wa atubu ilayh",
      meaning: "I seek forgiveness from Allah the Almighty and repent to Him."
    },
    practical: "Pray two rak'ahs of sincere repentance (Salat al-Tawbah) today, then let go—Allah has already forgiven you."
  },
  
  loneliness: {
    empathy: "Loneliness can feel heavy, but remember, you're never truly alone.",
    comfort: {
      source: "Quran 2:186",
      text: "\"And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.\""
    },
    dua: {
      arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
      transliteration: "Allahumma inni a'udhu bika minal-hammi wal-hazan",
      meaning: "O Allah, I seek refuge in You from anxiety and sorrow."
    },
    practical: "Reach out to one person today—send a message, make a call. Connection is worship, and you deserve to feel seen."
  },
  
  grief: {
    empathy: "Your grief is valid, and it's okay to feel the weight of loss deeply.",
    comfort: {
      source: "Quran 2:156",
      text: "\"Indeed we belong to Allah, and indeed to Him we will return.\""
    },
    dua: {
      arabic: "اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
      transliteration: "Allahumma'-jurni fi museebati wakhluf li khayran minha",
      meaning: "O Allah, reward me for my affliction and replace it with something better."
    },
    practical: "Allow yourself to cry if needed. Then sit in quiet remembrance (dhikr) for just 5 minutes—healing comes in gentle waves."
  },
  
  stress: {
    empathy: "The pressure you're under is real, and it's exhausting to carry so much.",
    comfort: {
      source: "Quran 65:3",
      text: "\"And whoever relies upon Allah - then He is sufficient for him.\""
    },
    dua: {
      arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا",
      transliteration: "Allahumma la sahla illa ma ja'altahu sahla",
      meaning: "O Allah, there is no ease except what You make easy."
    },
    practical: "Write down three tasks. Pick the smallest one and do it now. Progress, not perfection, is what matters."
  },
  
  fear: {
    empathy: "Fear can grip the heart tightly, but courage begins with acknowledging it.",
    comfort: {
      source: "Quran 3:173",
      text: "\"Allah is sufficient for us, and He is the best Disposer of affairs.\""
    },
    dua: {
      arabic: "اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا",
      transliteration: "Allahu Allahu Rabbi la ushriku bihi shay'a",
      meaning: "Allah, Allah is my Lord, I associate nothing with Him."
    },
    practical: "Before you sleep tonight, recite Ayat al-Kursi. Let its protection wrap around your worries like a shield."
  },
  
  doubt: {
    empathy: "Questioning and seeking understanding is part of deepening your faith.",
    comfort: {
      source: "Quran 13:28",
      text: "\"Verily, in the remembrance of Allah do hearts find rest.\""
    },
    dua: {
      arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
      transliteration: "Rabbish-rahli sadri wa yassir li amri",
      meaning: "O my Lord, expand my chest and make my task easy for me."
    },
    practical: "Read one page of Quran with translation today. Seek understanding, not just answers—clarity will come."
  },
  
  anger: {
    empathy: "Your anger is a sign that something matters deeply to you.",
    comfort: {
      source: "Hadith - Bukhari",
      text: "The Prophet ﷺ said: 'The strong person is not the one who can wrestle, but the one who controls himself when angry.'"
    },
    dua: {
      arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
      transliteration: "A'udhu billahi minash-shaytanir-rajeem",
      meaning: "I seek refuge in Allah from the accursed Satan."
    },
    practical: "Change your position right now—if standing, sit; if sitting, lie down. Physical change helps emotional calm."
  },
  
  gratitude: {
    empathy: "Your heart is open to blessings, and that awareness is beautiful.",
    comfort: {
      source: "Quran 14:7",
      text: "\"If you are grateful, I will surely increase you [in favor].\""
    },
    dua: {
      arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      transliteration: "Alhamdulillahi Rabbil-'aalameen",
      meaning: "All praise is due to Allah, Lord of all the worlds."
    },
    practical: "Write down three specific blessings from today before you sleep. Let gratitude become your evening ritual."
  },
  
  hope: {
    empathy: "Holding onto hope, even when things are hard, shows incredible strength.",
    comfort: {
      source: "Quran 12:87",
      text: "\"Do not despair of the mercy of Allah. Indeed, no one despairs of Allah's mercy except the disbelieving people.\""
    },
    dua: {
      arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
      transliteration: "Ya Hayyu Ya Qayyum, bi-rahmatika astaghith",
      meaning: "O Ever-Living, O Sustainer, by Your mercy I seek help."
    },
    practical: "Set one small, achievable goal for tomorrow. Hope grows when we take even tiny steps forward."
  },
  
  default: {
    empathy: "Whatever you're feeling right now is valid, and you're not alone in it.",
    comfort: {
      source: "Quran 94:5-6",
      text: "\"For indeed, with hardship comes ease. Indeed, with hardship comes ease.\""
    },
    dua: {
      arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ",
      transliteration: "Allahumma inni as'aluka al-'afiyah fid-dunya wal-akhirah",
      meaning: "O Allah, I ask You for well-being in this world and the Hereafter."
    },
    practical: "Take a moment to step outside or look out a window. Ground yourself in the present—this moment is a gift."
  }
};

// Analyze user input and find matching wisdom
function analyzeInput(text) {
  const lowerText = text.toLowerCase();
  
  const keywords = {
    anxiety: ['anxious', 'anxiety', 'worried', 'worry', 'nervous', 'future', 'uncertain', 'scared about'],
    guilt: ['guilt', 'guilty', 'mistake', 'regret', 'ashamed', 'sinned', 'wrong', 'messed up'],
    loneliness: ['lonely', 'alone', 'isolated', 'no one', 'nobody', 'friends', 'disconnect'],
    grief: ['grief', 'loss', 'died', 'death', 'passed away', 'miss', 'mourning', 'lost'],
    stress: ['stress', 'overwhelmed', 'pressure', 'too much', 'exhausted', 'burnout', 'tired'],
    fear: ['fear', 'afraid', 'scared', 'terrified', 'phobia', 'panic'],
    doubt: ['doubt', 'confused', 'question', 'unsure', 'faith', 'believe', 'why'],
    anger: ['angry', 'anger', 'mad', 'furious', 'frustrated', 'rage', 'upset'],
    gratitude: ['grateful', 'thankful', 'blessed', 'appreciation', 'alhamdulillah', 'good day'],
    hope: ['hope', 'hopeful', 'optimistic', 'better', 'improve', 'forward']
  };
  
  let maxScore = 0;
  let matchedCategory = 'default';
  
  for (const [category, words] of Object.entries(keywords)) {
    let score = 0;
    for (const word of words) {
      if (lowerText.includes(word)) {
        score++;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      matchedCategory = category;
    }
  }
  
  return wisdomDatabase[matchedCategory];
}

// Display response
function displayResponse(wisdom) {
  document.getElementById('empathyText').textContent = wisdom.empathy;
  
  const comfortDiv = document.getElementById('comfortText');
  comfortDiv.innerHTML = `
    <p class="font-medium text-slate-800 mb-1">${wisdom.comfort.text}</p>
    <p class="text-xs text-slate-500">— ${wisdom.comfort.source}</p>
  `;
  
  document.getElementById('duaArabic').textContent = wisdom.dua.arabic;
  document.getElementById('duaTransliteration').textContent = wisdom.dua.transliteration;
  document.getElementById('duaMeaning').innerHTML = `<strong>Meaning:</strong> ${wisdom.dua.meaning}`;
  
  document.getElementById('practicalText').textContent = wisdom.practical;
  
  // Show response area with animation
  document.getElementById('loadingState').classList.add('hidden');
  document.getElementById('responseArea').classList.remove('hidden');
  
  // Scroll to response
  setTimeout(() => {
    document.getElementById('responseArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// Handle form submission
function handleSubmit() {
  const userInput = document.getElementById('userInput').value.trim();
  
  if (!userInput) {
    alert('Please share what\'s on your heart.');
    return;
  }
  
  // Show loading state
  document.getElementById('loadingState').classList.remove('hidden');
  document.getElementById('responseArea').classList.add('hidden');
  
  // Scroll to loading
  setTimeout(() => {
    document.getElementById('loadingState').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
  
  // Simulate processing time for better UX
  setTimeout(() => {
    const wisdom = analyzeInput(userInput);
    displayResponse(wisdom);
  }, 1500);
}

// Event listeners
document.getElementById('submitBtn').addEventListener('click', handleSubmit);

document.getElementById('userInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    handleSubmit();
  }
});

document.getElementById('tryAgainBtn').addEventListener('click', () => {
  document.getElementById('userInput').value = '';
  document.getElementById('responseArea').classList.add('hidden');
  document.getElementById('userInput').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Example button handlers
document.querySelectorAll('.example-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('userInput').value = btn.textContent;
    document.getElementById('userInput').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});