import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface YogaClass {
  id: string;
  title: string;
  title_hi?: string;
  title_gu?: string;
  instructor: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  category: 'Flow' | 'Restorative' | 'Meditation' | 'Power';
  duration: number; // in minutes
  image: string;
  description: string;
  description_hi?: string;
  description_gu?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  private mockClasses: YogaClass[] = [
    {
      id: '1',
      title: 'Sunrise Vinyasa Flow',
      title_hi: 'सनराइज विन्यास फ्लो',
      title_gu: 'સનરાઇઝ વિન્યાસા ફ્લો',
      instructor: 'Elena Rios',
      difficulty: 'All Levels',
      category: 'Flow',
      duration: 45,
      image: '/thumbnaillandscape.png', // Reusing an existing image in the project for mockup
      description: 'Start your day with energizing breath and movement. This flow connects breath with continuous motion.',
      description_hi: 'ऊर्जावान श्वास और गति के साथ अपने दिन की शुरुआत करें।',
      description_gu: 'શક્તિશાળી શ્વાસ અને હલનચલન સાથે તમારા દિવસની શરૂઆત કરો.'
    },
    {
      id: '2',
      title: 'Deep Restorative Yin',
      title_hi: 'डीप रिस्टोरेटिव यिन',
      title_gu: 'ડીપ રિસ્ટોરેટિવ યિન',
      instructor: 'Marcus Chen',
      difficulty: 'Beginner',
      category: 'Restorative',
      duration: 60,
      image: '/thumbnail.png', // Reusing existing image
      description: 'Long holds to release deep connective tissue tension. Perfect for recovery and relaxation.',
      description_hi: 'गहरे तनाव को दूर करने के लिए लंबे होल्ड्स। विश्राम के लिए बिल्कुल सही।',
      description_gu: 'ઊંડા તણાવને મુક્ત કરવા માટે લાંબા હોલ્ડ્સ. આરામ માટે યોગ્ય.'
    },
    {
      id: '3',
      title: 'Power Core Flow',
      title_hi: 'पावर कोर फ्लो',
      title_gu: 'પાવર કોર ફ્લો',
      instructor: 'Sarah Jenkins',
      difficulty: 'Intermediate',
      category: 'Power',
      duration: 45,
      image: '/thumbnaillandscape.png',
      description: 'A dynamic, challenging sequence focusing on core strength, balance, and endurance.',
      description_hi: 'कोर स्ट्रेंथ, बैलेंस और सहनशक्ति पर केंद्रित एक गतिशील क्रम।',
      description_gu: 'કોર સ્ટ્રેન્થ, બેલેન્સ અને સહનશક્તિ પર ધ્યાન કેન્દ્રિત કરતો ગતિશીલ ક્રમ.'
    },
    {
      id: '4',
      title: 'Guided Morning Meditation',
      title_hi: 'निर्देशित सुबह का ध्यान',
      title_gu: 'માર્ગદર્શિત સવારનું ધ્યાન',
      instructor: 'Elena Rios',
      difficulty: 'Beginner',
      category: 'Meditation',
      duration: 30,
      image: '/thumbnail.png',
      description: 'Find stillness and set your intention for the day with this gentle guided meditation.',
      description_hi: 'स्थिरता खोजें और इस सौम्य निर्देशित ध्यान के साथ दिन के लिए अपना इरादा निर्धारित करें।',
      description_gu: 'સ્થિરતા શોધો અને આ સૌમ્ય માર્ગદર્શિત ધ્યાન સાથે દિવસ માટે તમારો ઇરાદો સેટ કરો.'
    },
    {
      id: '5',
      title: 'Advanced Inversions',
      title_hi: 'उन्नत इनवर्जन',
      title_gu: 'અદ્યતન ઇન્વર્ઝન',
      instructor: 'Marcus Chen',
      difficulty: 'Advanced',
      category: 'Power',
      duration: 75,
      image: '/thumbnaillandscape.png',
      description: 'Explore arm balances and inversions safely. Prior yoga experience required.',
      description_hi: 'सुरक्षित रूप से आर्म बैलेंस और इनवर्जन का अन्वेषण करें।',
      description_gu: 'સુરક્ષિત રીતે આર્મ બેલેન્સ અને ઇન્વર્ઝનનું અન્વેષણ કરો.'
    },
    {
      id: '6',
      title: 'Evening Wind Down',
      title_hi: 'इवनिंग विंड डाउन',
      title_gu: 'સાંજનો વિન્ડ ડાઉન',
      instructor: 'Sarah Jenkins',
      difficulty: 'All Levels',
      category: 'Restorative',
      duration: 45,
      image: '/thumbnail.png',
      description: 'Gentle stretching to release the day\'s tension before bedtime.',
      description_hi: 'सोने से पहले दिन के तनाव को दूर करने के लिए हल्का स्ट्रेचिंग।',
      description_gu: 'સૂતા પહેલા દિવસના તણાવને દૂર કરવા માટે હળવું સ્ટ્રેચિંગ.'
    }
  ];

  getClasses(): Observable<YogaClass[]> {
    return of(this.mockClasses);
  }
}
