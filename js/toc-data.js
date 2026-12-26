const tocData = [
    {
        title: "교과서",
        sublist: [
            {
                title: "제1장 기적의 의미(5~11)",
                playlist: ["audio_5_1.mp3", "audio_5_2.mp3", "audio_6.mp3", "audio_7.mp3", "audio_8.mp3", "audio_9.mp3", "audio_10.mp3", "audio_11.mp3"],
                sublist: [
                    { title: "기적수업 서문", playlist: ["audio_1_1.mp3", "audio_1_2.mp3", "audio_1_3.mp3"] },
                    "교과서 서문",
                    { title: "T-1.I. 기적의 원리", playlist: ["audio_5_1.mp3", "audio_5_2.mp3"] },
                    "T-1.II. 계시, 시간과 기적",
                    "T-1.III. 속죄와 기적",
                    "T-1.IV. 어둠에서 벗어나기",
                    "T-1.V. 전일성과 영",
                    "T-1.VI. 필요라는 허상",
                    "T-1.VII. 기적충동의 왜곡"
                ]
            },
            {
                title: "제2장 분리와 속죄(14~22)",
                playlist: ["audio_14.mp3", "audio_15.mp3", "audio_16.mp3", "audio_17.mp3", "audio_18_1.mp3", "audio_18_2.mp3", "audio_19.mp3", "audio_20_1.mp3", "audio_20_2.mp3", "audio_21_1.mp3", "audio_21_2.mp3", "audio_22.mp3"],
                sublist: ["T-2.I. 분리의 기원", "T-2.II. 방어로서의 속죄", "T-2.III. 하나님의 제단", "T-2.IV. 두려움으로부터 해방인 치유", { title: "T-2.V. 기적을 행하는 자의 역할", playlist: ["audio_18_1.mp3", "audio_18_2.mp3"] }, "T-2.V.A. 기적을 행하는 자가 알아야 할 특별한 원리", { title: "T-2.VI. 두려움과 갈등", playlist: ["audio_20_1.mp3", "audio_20_2.mp3"] }, { title: "T-2.VII. 원인과 결과", playlist: ["audio_21_1.mp3", "audio_21_2.mp3"] }, "T-2.VIII. 최후의 심판의 의미"]
            },
            {
                title: "제3장 결백한 지각(25~31)",
                playlist: ["audio_25_1.mp3", "audio_25_2.mp3", "audio_26.mp3", "audio_27.mp3", "audio_28_1.mp3", "audio_28_2.mp3", "audio_29_1.mp3", "audio_29_2.mp3", "audio_30_1.mp3", "audio_30_2.mp3", "audio_31.mp3"],
                sublist: [{ title: "T-3.I. 희생 없는 속죄", playlist: ["audio_25_1.mp3", "audio_25_2.mp3"] }, "T-3.II. 참된 지각인 기적", "T-3.III. 지각 대 지식", { title: "T-3.IV. 오류와 에고", playlist: ["audio_28_1.mp3", "audio_28_2.mp3"] }, { title: "T-3.V. 지각을 넘어서", playlist: ["audio_29_1.mp3", "audio_29_2.mp3"] }, { title: "T-3.VI. 심판과 권위 문제", playlist: ["audio_30_1.mp3", "audio_30_2.mp3"] }, "T-3.VII. 창조 대 자아상"]
            },
            {
                title: "제4장 에고의 허상(34~41)",
                sublist: ["T-4.in. 서문", { title: "T-4.I. 바른 교육과 바른 학습", playlist: ["audio_35_1.mp3", "audio_35_2.mp3"] }, { title: "T-4.II. 에고와 거짓 자율", playlist: ["audio_36_1.mp3", "audio_36_2.mp3"] }, { title: "T-4.III. 갈등 없는 사랑", playlist: ["audio_37_1.mp3", "audio_37_2.mp3"] }, { title: "T-4.IV. 그럴 필요가 없다", playlist: ["audio_38_1.mp3", "audio_38_2.mp3"] }, "T-4.V. 에고와 육체의 허상", "T-4.VI. 하나님의 상급賞給", { title: "T-4.VII. 창조와 소통", playlist: ["audio_41_1.mp3", "audio_41_2.mp3"] }]
            },
            {
                title: "제5장 치유와 전일성(44~51)",
                sublist: ["T-5.in. 서문", "T-5.I. 성령에게 보내는 초대장", { title: "T-5.II. 하나님을 대변하는 음성", playlist: ["audio_46_1.mp3", "audio_46_2.mp3"] }, "T-5.III. 구원으로 이끄는 안내자", "T-5.IV. 가르침과 치유", "T-5.V. 에고는 어떻게 죄책감을 이용하는가", "T-5.VI. 시간과 영원", "T-5.VII. 하나님을 택함"]
            },
            {
                title: "제6장 사랑의 가르침(54~62)",
                sublist: ["T-6.in. 서문", { title: "T-6.I. 십자가의 메시지", playlist: ["audio_55_1.mp3", "audio_55_2.mp3", "audio_55_3.mp3"] }, { title: "T-6.II. 투사의 대안", playlist: ["audio_56_1.mp3", "audio_56_2.mp3"] }, "T-6.III. 공격의 포기", { title: "T-6.IV. 유일한 답", playlist: ["audio_58_1.mp3", "audio_59_2.mp3"] }, "T-6.V. 성령의 가르침", "T-6.V.A. 가지려면 모두에게 모두 주라", { title: "T-6.V.B. 평화를 가지려면, 평화를 가르쳐 평화를 배우라", playlist: ["audio_61_1.mp3", "audio_61_2.mp3"] }, { title: "T-6.V.C. 오직 하나님과 그 나라를 지키기 위해 경계하라", playlist: ["audio_62_1.mp3", "audio_62_2.mp3"] }]
            },
            {
                title: "제7장 왕국의 선물(65~75)",
                sublist: [{ title: "T-7.I. 마지막 단계", playlist: ["audio_65_1.mp3", "audio_65_2.mp3"] }, { title: "T-7.II. 왕국의 법", playlist: ["audio_66_1.mp3", "audio_66_2.mp3"] }, "T-7.III. 왕국의 실재", "T-7.IV. 진리의 인식인 치유", { title: "T-7.V. 치유와 마음의 불변성", playlist: ["audio_69_1.mp3", "audio_69_2.mp3"] }, { title: "T-7.VI. 경계에서 평화로", playlist: ["audio_70_1.mp3", "audio_70_2.mp3"] }, { title: "T-7.VII. 왕국의 전체성", playlist: ["audio_71_1.mp3", "audio_71_2.mp3"] }, "T-7.VIII. 믿기지 않는 믿음", "T-7.IX. 왕국의 확장", { title: "T-7.X. 고통과 기쁨의 혼동", playlist: ["audio_74_1.mp3", "audio_74_2.mp3"] }, { title: "T-7.XI. 은총의 상태", playlist: ["audio_75_1.mp3", "audio_75_2.mp3"] }]
            },
            {
                title: "제8장 귀환(78~86)",
                sublist: ["T-8.I. 교육과정의 방향", { title: "T-8.II. 속박과 자유의 차이", playlist: ["audio_79_1.mp3", "audio_79_2.mp3"] }, { title: "T-8.III. 거룩한 만남", playlist: ["audio_80_1.mp3", "audio_80_2.mp3"] }, { title: "T-8.IV. 자유의 선물", playlist: ["audio_81_1.mp3", "audio_81_2.mp3"] }, "T-8.V. 성자단의 통합된 뜻", { title: "T-8.VI. 하나님의 보물", playlist: ["audio_83_1.mp3", "audio_83_2.mp3"] }, { title: "T-8.VII. 소통 수단인 육체", playlist: ["audio_84_1.mp3", "audio_84_2.mp3"] }, { title: "T-8.VIII. 수단이나 목적이 되는 육체", playlist: ["audio_85_1.mp3", "audio_85_2.mp3"] }, { title: "T-8.IX. 교정된 지각인 치유", playlist: ["audio_86_1.mp3", "audio_86_2.mp3"] }]
            },
            {
                title: "제9장 속죄의 수용(89~96)",
                sublist: [{ title: "T-9.I. 실재의 수용", playlist: ["audio_89_1.mp3", "audio_89_2.mp3"] }, { title: "T-9.II. 기도의 응답", playlist: ["audio_90_1.mp3", "audio_90_2.mp3"] }, { title: "T-9.III. 오류의 교정", playlist: ["audio_91_1.mp3", "audio_91_2.mp3"] }, { title: "T-9.IV. 성령의 용서 계획", playlist: ["audio_92_1.mp3", "audio_92_2.mp3"] }, { title: "T-9.V. 치유되지 않은 치유사", playlist: ["audio_93_1.mp3", "audio_93_2.mp3"] }, "T-9.VI. 형제를 받아들임", { title: "T-9.VII. 두 평가", playlist: ["audio_95_1.mp3", "audio_95_2.mp3"] }, { title: "T-9.VIII. 장엄과 과장", playlist: ["audio_96_1.mp3", "audio_96_2.mp3"] }]
            },
            {
                title: "제10장 병이라는 우상(99~104)",
                sublist: ["T-10.in. 서문", "T-10.I. 하나님 안의 집에서", "T-10.II. 잊겠다는 결정", { title: "T-10.III. 병의 신", playlist: ["audio_102_1.mp3", "audio_102_2.mp3"] }, { title: "T-10.IV. 병의 종말", playlist: ["audio_103_1.mp3", "audio_103_2.mp3"] }, { title: "T-10.V. 하나님에 대한 부인", playlist: ["audio_104_1.mp3", "audio_104_2.mp3"] }]
            },
            {
                title: "제11장 하나님인가 에고인가(107~115)",
                sublist: ["T-11.in. 서문", { title: "T-11.I. 부권의 선물들", playlist: ["audio_108_1.mp3", "audio_108_2.mp3"] }, "T-11.II. 치유로의 초대", { title: "T-11.III. 어둠에서 빛으로", playlist: ["audio_110_1.mp3", "audio_110_2.mp3"] }, { title: "T-11.IV. 하나님의 아들이 받은 유산", playlist: ["audio_111_1.mp3", "audio_111_2.mp3"] }, { title: "T-11.V. 에고의 '역동성動力性'", playlist: ["audio_112_1.mp3", "audio_112_2.mp3", "audio_112_3.mp3"] }, { title: "T-11.VI. 속량贖良에 눈 뜸", playlist: ["audio_113_1.mp3", "audio_113_2.mp3"] }, "T-11.VII. 실재의 조건", { title: "T-11.VIII. 문제와 답", playlist: ["audio_115_1.mp3", "audio_115_2.mp3"] }]
            },
            {
                title: "제12장 성령의 교육과정(118~125)",
                sublist: [{ title: "T-12.I. 성령의 판단", playlist: ["audio_118_1.mp3", "audio_118_2.mp3"] }, { title: "T-12.II. 하나님을 기억하는 지름길", playlist: ["audio_119_1.mp3", "audio_119_2.mp3"] }, { title: "T-12.III. 실재에 대한 투자", playlist: ["audio_120_1.mp3", "audio_120_2.mp3"] }, "T-12.IV. 구함과 찾음", { title: "T-12.V. 온전한 교육과정", playlist: ["audio_122_1.mp3", "audio_122_2.mp3"] }, "T-12.VI. 그리스도의 비전", { title: "T-12.VII. 내면의 성찰", playlist: ["audio_124_1.mp3", "audio_124_2.mp3", "audio_124_3.mp3"] }, { title: "T-12.VIII. 사랑을 끌어당기는 사랑", playlist: ["audio_125_1.mp3", "audio_125_2.mp3"] }]
            },
            {
                title: "제13장 죄 없는 세상(128~139)",
                sublist: ["T-13.in. 서문", { title: "T-13.I. 무죄와 상처받을 수 없음", playlist: ["audio_129_1.mp3", "audio_129_2.mp3"] }, { title: "T-13.II. 죄 없는 하나님의 아들", playlist: ["audio_130_1.mp3", "audio_130_2.mp3"] }, { title: "T-13.III. 속량에 대한 두려움", playlist: ["audio_131_1.mp3", "audio_131_2.mp3"] }, { title: "T-13.IV. 시간의 기능", playlist: ["audio_132_1.mp3", "audio_132_2.mp3"] }, { title: "T-13.V. 두 감정", playlist: ["audio_133_1.mp3", "audio_133_2.mp3"] }, { title: "T-13.VI. 현재의 발견", playlist: ["audio_134_1.mp3", "audio_134_2.mp3"] }, { title: "T-13.VII. 실재세상을 얻음", playlist: ["audio_135_1.mp3", "audio_135_2.mp3"] }, { title: "T-13.VIII. 지각에서 지식으로", playlist: ["audio_136_1.mp3", "audio_136_2.mp3"] }, { title: "T-13.IX. 죄책의 구름", playlist: ["audio_137_1.mp3", "audio_137_2.mp3"] }, { title: "T-13.X. 죄책감에서의 해방", playlist: ["audio_138_1.mp3", "audio_138_2.mp3"] }, { title: "T-13.XI. 천국의 평화", playlist: ["audio_139_1.mp3", "audio_139_2.mp3"] }]
            },
            {
                title: "제14장 진리의 가르침(142~153)",
                sublist: ["T-14.in. 서문", "T-14.I. 배움의 조건", { title: "T-14.II. 행복한 학습자", playlist: ["audio_144_1.mp3", "audio_144_2.mp3"] }, { title: "T-14.III. 죄책감을 느끼지 않겠다는 결정", playlist: ["audio_145_1.mp3", "audio_145_2.mp3", "audio_145_3.mp3"] }, { title: "T-14.IV. 속죄에서 네가 맡은 역할", playlist: ["audio_146_1.mp3", "audio_146_2.mp3"] }, { title: "T-14.V. 속죄의 원圓", playlist: ["audio_147_1.mp3", "audio_147_2.mp3"] }, { title: "T-14.VI. 소통의 빛", playlist: ["audio_148_1.mp3", "audio_148_2.mp3"] }, "T-14.VII. 성령과 공유하는 지각", "T-14.VIII. 거룩한 만남의 장소", { title: "T-14.IX. 거룩함의 반영", playlist: ["audio_151_1.mp3", "audio_151_2.mp3"] }, { title: "T-14.X. 기적의 동등함", playlist: ["audio_152_1.mp3", "audio_152_2.mp3"] }, { title: "T-14.XI. 진리에 대한 검증", playlist: ["audio_153_1.mp3", "audio_153_2.mp3"] }]
            },
            {
                title: "제15장 거룩한 순간(156~166)",
                sublist: [{ title: "T-15.I. 시간을 사용하는 두 가지 방법", playlist: ["audio_156_1.mp3", "audio_156_2.mp3", "audio_156_3.mp3"] }, "T-15.II. 의심의 종말", { title: "T-15.III. 왜소함과 장대함", playlist: ["audio_158_1.mp3", "audio_158_2.mp3"] }, { title: "T-15.IV. 거룩한 순간을 연습하기", playlist: ["audio_159_1.mp3", "audio_159_2.mp3"] }, { title: "T-15.V. 거룩한 순간과 특별한 관계", playlist: ["audio_160_1.mp3", "audio_160_2.mp3"] }, { title: "T-15.VI. 거룩한 순간과 하나님의 법", playlist: ["audio_161_1.mp3", "audio_161_2.mp3"] }, { title: "T-15.VII. 불필요한 희생", playlist: ["audio_162_1.mp3", "audio_162_2.mp3"] }, "T-15.VIII. 유일한 실재 관계", "T-15.IX. 거룩한 순간과 하나님의 끌어당김", { title: "T-15.X. 거듭남의 시간", playlist: ["audio_165_1.mp3", "audio_165_2.mp3"] }, { title: "T-15.XI. 희생의 종말인 성탄절", playlist: ["audio_166_1.mp3", "audio_166_2.mp3"] }]
            },
            {
                title: "제16장 허상에 대한 용서(169~175)",
                sublist: ["T-16.I. 진정한 공감", { title: "T-16.II. 거룩함의 권능", playlist: ["audio_170_1.mp3", "audio_170_2.mp3"] }, { title: "T-16.III. 가르침의 상급賞給", playlist: ["audio_172_1.mp3", "audio_171_2.mp3"] }, { title: "T-16.IV. 사랑의 실재와 허상", playlist: ["audio_172_1.mp3", "audio_172_2.mp3"] }, { title: "T-16.V. 완성을 위한 선택", playlist: ["audio_173_1.mp3", "audio_173_2.mp3", "audio_173_3.mp3"] }, { title: "T-16.VI. 실재세상을 건너는 다리", playlist: ["audio_174_1.mp3", "audio_174_2.mp3"] }, { title: "T-16.VII. 허상의 종말", playlist: ["audio_175_1.mp3", "audio_175_2.mp3"] }]
            },
            {
                title: "제17장 용서와 거룩한 관계(178~185)",
                sublist: ["T-17.I. 환상을 진리로 가져오기", { title: "T-17.II. 용서받은 세상", playlist: ["audio_179_1.mp3", "audio_179_2.mp3"] }, { title: "T-17.III. 과거의 그림자", playlist: ["audio_180_1.mp3", "audio_180_2.mp3"] }, { title: "T-17.IV. 두 그림", playlist: ["audio_181_1.mp3", "audio_181_2.mp3"] }, { title: "T-17.V. 치유된 관계", playlist: ["audio_182_1.mp3", "audio_182_2.mp3", "audio_182_3.mp3"] }, "T-17.VI. 목표 설정", { title: "T-17.VII. 믿음의 요청", playlist: ["audio_184_1.mp3", "audio_184_2.mp3"] }, "T-17.VIII. 평화의 조건"]
            },
            {
                title: "제18장 꿈의 종결(188~196)",
                sublist: [{ title: "T-18.I. 실재의 대체", playlist: ["audio_188_1.mp3", "audio_188_2.mp3"] }, { title: "T-18.II. 꿈의 기반", playlist: ["audio_189_1.mp3", "audio_189_2.mp3"] }, { title: "T-18.III. 꿈속의 빛", playlist: ["audio_190_1.mp3", "audio_190_2.mp3"] }, { title: "T-18.IV. 작은 용의", playlist: ["audio_191_1.mp3", "audio_191_2.mp3"] }, "T-18.V. 행복한 꿈", { title: "T-18.VI. 몸을 넘어서", playlist: ["audio_193_1.mp3", "audio_193_2.mp3"] }, { title: "T-18.VII. 나는 아무것도 할 필요가 없다", playlist: ["audio_194_1.mp3", "audio_194_2.mp3"] }, { title: "T-18.VIII. 작은 동산", playlist: ["audio_195_1.mp3", "audio_195_2.mp3"] }, { title: "T-18.IX. 두 세상", playlist: ["audio_196_1.mp3", "audio_196_2.mp3"] }]
            },
            {
                title: "제19장 평화의 달성(199~210)",
                sublist: [{ title: "T-19.I. 치유와 믿음", playlist: ["audio_199_1.mp3", "audio_199_2.mp3", "audio_199_3.mp3"] }, { title: "T-19.II. 죄와 오류", playlist: ["audio_200_1.mp3", "audio_200_2.mp3"] }, { title: "T-19.III. 죄의 비실재성", playlist: ["audio_201_1.mp3", "audio_201_2.mp3"] }, "T-19.IV. 평화를 가로막는 장애", { title: "T-19.IV.A. 첫 번째 장애: 평화를 없애려는 열망", playlist: ["audio_203_1.mp3", "audio_203_2.mp3"] }, { title: "i. 죄책의 매력", playlist: ["audio_204_1.mp3", "audio_204_2.mp3", "audio_204_3.mp3"] }, { title: "T-19.IV.B. 두 번째 장애: 몸은 몸이 제공하는 것 때문에 가치 있다는 믿음", playlist: ["audio_205_1.mp3", "audio_205_2.mp3"] }, { title: "i. 고통의 매력", playlist: ["audio_206_1.mp3", "audio_206_2.mp3", "audio_206_3.mp3"] }, { title: "T-19.IV.C. 세 번째 장애: 죽음의 매력", { title: "i. 썩지 않는 몸", playlist: ["audio_208_1.mp3", "audio_208_2.mp3"] }, "T-19.IV.D. 네 번째 장애: 하나님에 대한 두려움", { title: "i. 장막을 거둠", playlist: ["audio_210_1.mp3", "audio_210_2.mp3", "audio_210_3.mp3"] }]
            },
            {
                title: "제20장 거룩함의 비전(213~220)",
                sublist: ["T-20.I. 거룩한 주간", { title: "T-20.II. 백합 선물", playlist: ["audio_214_1.mp3", "audio_214_2.mp3"] }, { title: "T-20.III. 조정으로서의 죄", playlist: ["audio_215_1.mp3", "audio_215_2.mp3"] }, { title: "T-20.IV. 방주에 오름", playlist: ["audio_216_1.mp3", "audio_216_2.mp3"] }, { title: "T-20.V. 영원을 알리는 전령", playlist: ["audio_217_1.mp3", "audio_217_2.mp3"] }, { title: "T-20.VI. 성령의 사원", playlist: ["audio_218_1.mp3", "audio_218_2.mp3"] }, { title: "T-20.VII. 수단과 목적의 일치", playlist: ["audio_219_1.mp3", "audio_219_2.mp3"] }, { title: "T-20.VIII. 무죄를 보는 비전", playlist: ["audio_220_1.mp3", "audio_220_2.mp3"] }]
            },
            {
                title: "제21장 이성과 지각(223~231)",
                sublist: ["T-21.in. 서문", { title: "T-21.I. 잊혀진 노래", playlist: ["audio_224_1.mp3", "audio_224_2.mp3"] }, { title: "T-21.II. 보는 것에 대한 책임", playlist: ["audio_225_1.mp3", "audio_225_2.mp3"] }, { title: "T-21.III. 믿음과 신념과 비전", playlist: ["audio_226_1.mp3", "audio_226_2.mp3", "audio_226_3.mp3"] }, { title: "T-21.IV. 내면을 보는 두려움", playlist: ["audio_227_1.mp3", "audio_227_2.mp3"] }, { title: "T-21.V. 이성의 기능", playlist: ["audio_228_1.mp3", "audio_228_2.mp3"] }, { title: "T-21.VI. 이성과 정신이상", playlist: ["audio_229_1.mp3", "audio_229_2.mp3"] }, { title: "T-21.VII. 대답되지 않은 마지막 질문", playlist: ["audio_230_1.mp3", "audio_230_2.mp3"] }, "T-21.VIII. 내면의 변화"]
            },
            {
                title: "제22장 구원과 거룩한 관계(234~240)",
                sublist: ["T-22.in. 서문", { title: "T-22.I. 거룩한 관계의 메시지", playlist: ["audio_235_1.mp3", "audio_235_2.mp3"] }, { title: "T-22.II. 형제의 무죄", playlist: ["audio_236_1.mp3", "audio_236_2.mp3"] }, { title: "T-22.III. 오류의 여러 형태와 이성", playlist: ["audio_237_1.mp3", "audio_237_2.mp3"] }, "T-22.IV. 갈림길", "T-22.V. 약함과 방어", { title: "T-22.VI. 거룩한 관계의 빛", playlist: ["audio_240_1.mp3", "audio_240_2.mp3", "audio_240_3.mp3"] }]
            },
            {
                title: "제23장 자신과의 전쟁(243~247)",
                sublist: ["T-23.in. 서문", { title: "T-23.I. 양립할 수 없는 신념", playlist: ["audio_244_1.mp3", "audio_244_2.mp3"] }, { title: "T-23.II. 혼돈의 법", playlist: ["audio_245_1.mp3", "audio_245_2.mp3", "audio_245_3.mp3", "audio_245_4.mp3"] }, "T-23.III. 타협 없는 구원", { title: "T-23.IV. 전쟁터 위에서", playlist: ["audio_247_1.mp3", "audio_247_2.mp3"] }]
            },
            {
                title: "제24장 특별함의 목적(250~257)",
                sublist: ["T-24.in. 서문", { title: "T-24.I. 사랑의 대체인 특별함", playlist: ["audio_251_1.mp3", "audio_251_2.mp3"] }, { title: "T-24.II. 특별함의 배반", playlist: ["audio_252_1.mp3", "audio_252_2.mp3"] }, { title: "T-24.III. 특별함의 용서", playlist: ["audio_253_1.mp3", "audio_253_2.mp3"] }, "T-24.IV. 특별함과 죄없음", { title: "T-24.V. 네 안의 그리스도", playlist: ["audio_255_1.mp3", "audio_255_2.mp3"] }, { title: "T-24.VI. 두려움으로부터의 구원", playlist: ["audio_256_1.mp3", "audio_256_2.mp3"] }, { title: "T-24.VII. 만남의 장소", playlist: ["audio_257_1.mp3", "audio_257_2.mp3"] }]
            },
            {
                title: "제25장 하나님의 정의正義(260~269)",
                sublist: ["T-25.in. 서문", "T-25.I. 진리로의 연결 고리", { title: "T-25.II. 어둠에서 건져내는 구원자", playlist: ["audio_263_1.mp3", "audio_263_2.mp3"] }, { title: "T-25.III. 지각과 선택", playlist: ["audio_263_1.mp3", "audio_263_2.mp3"] }, "T-25.IV. 네가 가져오는 빛", "T-25.V. 무죄 상태", { title: "T-25.VI. 단일한 기능", playlist: ["audio_266_1.mp3", "audio_266_2.mp3"] }, { title: "T-25.VII. 구원의 반석", playlist: ["audio_267_1.mp3", "audio_267_2.mp3"] }, { title: "T-25.VIII. 사랑으로 돌아온 정의", playlist: ["audio_268_1.mp3", "audio_268_2.mp3"] }, { title: "T-25.IX. 천국의 정의正義", playlist: ["audio_269_1.mp3", "audio_269_2.mp3"] }]
            },
            {
                title: "제26장 변환(272~281)",
                sublist: [{ title: "T-26.I. 하나님의 '희생'", playlist: ["audio_272_1.mp3", "audio_272_2.mp3"] }, { title: "T-26.II. 수많은 형태 그리고 단 하나의 교정", playlist: ["audio_273_1.mp3", "audio_273_2.mp3"] }, "T-26.III. 접경지대", "T-26.IV. 죄가 떠난 자리", { title: "T-26.V. 작은 방해물", playlist: ["audio_276_1.mp3", "audio_276_2.mp3"] }, "T-26.VI. 정해진 친구", { title: "T-26.VII. 치유의 법칙", playlist: ["audio_278_1.mp3", "audio_278_2.mp3", "audio_278_3.mp3"] }, { title: "T-26.VIII. 즉시 오는 구원", playlist: ["audio_279_1.mp3", "audio_279_2.mp3"] }, { title: "T-26.IX. 그들이 왔으므로", playlist: ["audio_280_1.mp3", "audio_280_2.mp3"] }, "T-26.X. 불의의 종말"]
            },
            {
                title: "제27장 꿈의 치유(284~291)",
                sublist: [{ title: "T-27.I. 십자가 그림", playlist: ["audio_284_1.mp3", "audio_284_2.mp3"] }, { title: "T-27.II. 치유에 대한 두려움", playlist: ["audio_285_1.mp3", "audio_285_2.mp3", "audio_285_3.mp3"] }, "T-27.III. 모든 상징 너머", "T-27.IV. 고요한 답", { title: "T-27.V. 치유의 모범", playlist: ["audio_288_1.mp3", "audio_288_2.mp3"] }, { title: "T-27.VI. 죄의 증인들", playlist: ["audio_289_1.mp3", "audio_289_2.mp3"] }, { title: "T-27.VII. 꿈꾸는 자", playlist: ["audio_290_1.mp3", "audio_290_2.mp3"] }, { title: "T-27.VIII. 꿈의 '주인공'", playlist: ["audio_291_1.mp3", "audio_291_2.mp3"] }]
            },
            {
                title: "제28장 두려움의 해제(294~300)",
                sublist: [{ title: "T-28.I. 현재의 기억", playlist: ["audio_294_1.mp3", "audio_294_2.mp3"] }, { title: "T-28.II. 결과와 원인의 역전", playlist: ["audio_295_1.mp3", "audio_295_2.mp3"] }, { title: "T-28.III. 결합하기로 동의함", playlist: ["audio_296_1.mp3", "audio_296_2.mp3"] }, { title: "T-28.IV. 더 위대한 결합", playlist: ["audio_297_1.mp3", "audio_297_2.mp3"] }, { title: "T-28.V. 두려운 꿈의 대체자", playlist: ["audio_298_1.mp3", "audio_298_2.mp3"] }, "T-28.VI. 비밀 맹세", "T-28.VII. 안전의 방주"]
            },
            {
                title: "제29장 깨어남(303~311)",
                sublist: [{ title: "T-29.I. 간격을 메움", playlist: ["audio_303_1.mp3", "audio_303_2.mp3"] }, { title: "T-29.II. 손님이 오심", playlist: ["audio_304_1.mp3", "audio_304_2.mp3"] }, "T-29.III. 하나님의 증인", "T-29.IV. 꿈의 역할", { title: "T-29.V. 변함없는 처소", playlist: ["audio_307_1.mp3", "audio_307_2.mp3"] }, { title: "T-29.VI. 용서와 시간의 종말", { title: "T-29.VII. 바깥에서 찾지 말라", playlist: ["audio_309_1.mp3", "audio_309_2.mp3"] }, { title: "T-29.VIII. 적그리스도", playlist: ["audio_310_1.mp3", "audio_310_2.mp3"] }, { title: "T-29.IX. 용서의 꿈", playlist: ["audio_311_1.mp3", "audio_311_2.mp3"] }]
            },
            {
                title: "제30장 새로운 시작(314~322)",
                sublist: ["T-30.in. 서문", { title: "T-30.I. 결정 규칙", playlist: ["audio_315_1.mp3", "audio_314_2.mp3"] }, "T-30.II. 의지의 자유", { title: "T-30.III. 모든 우상 너머", playlist: ["audio_317_1.mp3", "audio_317_2.mp3"] }, { title: "T-30.IV. 허상 뒤의 진실", playlist: ["audio_318_1.mp3", "audio_318_2.mp3"] }, { title: "T-30.V. 유일한 목적", playlist: ["audio_319_1.mp3", "audio_319_2.mp3"] }, { title: "T-30.VI. 용서의 정당성", playlist: ["audio_320_1.mp3", "audio_320_2.mp3"] }, "T-30.VII. 새로운 해석", "T-30.VIII. 변함없는 실재"]
            },
            {
                title: "제31장 마지막 비전(325~332)",
                sublist: [{ title: "T-31.I. 구원의 단순성", playlist: ["audio_325_1.mp3", "audio_325_2.mp3"] }, { title: "T-31.II. 그리스도와의 동행", playlist: ["audio_326_1.mp3", "audio_326_2.mp3"] }, "T-31.III. 자신을 고소하는 자", { title: "T-31.IV. 진정한 대안", playlist: ["audio_328_1.mp3", "audio_328_2.mp3"] }, { title: "T-31.V. 자아개념 대 자아", playlist: ["audio_329_1.mp3", "audio_329_2.mp3"] }, "T-31.VI. 영을 인식함", { title: "T-31.VII. 구원자의 비전", playlist: ["audio_331_1.mp3", "audio_331_2.mp3"] }, { title: "T-31.VIII. 다시 선택하라", playlist: ["audio_332_1.mp3", "audio_332_2.mp3"] }]
            }
        ]
    },
    {
        title: "연습서 1부",
        sublist: ["연습서 서문", "1~20과", "21~40과", "41~60과", "61~80과", "81~100과", "101~120과", "121~140과", "141~160과", "161~180과", "181~200과", "201~220과"]
    },
    {
        title: "연습서 2부",
        sublist: ["221~240과", "241~260과", "261~280과", "281~300과", "301~320과", "321~340과", "341~360과", "361~365과", "맺음말"]
    },
    {
        title: "부록",
        sublist: [
            {
                title: "교사용 지침서",
                sublist: ["서문", "1. 하나님의 교사는 누구인가?", "2. 그들의 학생은 누구인가?", "3. 교육 수준이란 무엇인가?", "4. 하나님 교사의 특성은 무엇인가?", { title: "5. 치유는 어떻게 이루어지는가?", sublist: ["I. 지각된 병의 목적", "II. 지각의 변화", "III. 하나님 교사의 역할"] }, "6. 치유는 확실한가?", "7. 치유는 반복되어야 하는가?", "8. 어떻게 해야 난이도를 지각하지 않을 수 있을까?", "9. 하나님의 교사에게 생활 환경의 변화가 요구되는가?", "10. 어떻게 판단을 포기하는가?", "11. 이 세상에서 어떻게 평화가 가능한가?", "12. 세상을 구원하려면 하나님의 교사는 몇 명이 필요한가?", "13. 희생의 진정한 의미는 무엇인가?", "14. 세상은 어떻게 끝나는가?", "15. 최후에는 모두가 심판을 받는가?", "16. 하나님의 교사는 어떻게 하루를 보내야 하는가?", "17. 하나님의 교사는 마술적인 생각을 어떻게 다루는가?", "18. 교정은 어떻게 이루어지는가?", "19. 정의란 무엇인가?", "20. 하나님의 평화란 무엇인가?", "21. 말은 치유에서 어떤 역할을 하는가?", "22. 치유와 속죄는 어떤 관련이 있는가?", "23. 예수는 치유에서 특별한 위치에 있는가?", "24. 환생은 있는가?", "25. '초'능력은 바람직한가?", "26. 하나님께 직접 도달할 수 있는가?", "27. 죽음이란 무엇인가?", "28. 부활이란 무엇인가?", "29. 기타"]
            },
            {
                title: "용어 해설",
                sublist: ["서문", "1. 마음 - 영", "2. 에고와 기적", "3. 용서와 그리스도의 얼굴", "4. 참된 지각과 지식", "5. 예수 - 그리스도", "6. 성령", "맺음말"]
            },
            {
                title: "심리치료",
                sublist: ["서문", "1. 심리치료의 목적", { title: "2. 심리치료의 과정", sublist: ["서문", "I. 심리치료의 한계", "II. 심리치료에서 종교의 위치", "III. 심리치료사의 역할", "IV. 병의 경과", "V. 치유의 과정", "VI. 치유의 정의定義", "VII. 환자와 치료사의 이상적인 관계"] }, { title: "3. 심리치료의 실행", sublist: ["I. 환자의 선정", "II. 심리치료는 전문직인가?", "III. 지불 문제"] }]
            },
            {
                title: "기도의 노래",
                sublist: ["서문", { title: "1. 기도", sublist: ["서문", "I. 진정한 기도", "II. 기도의 사다리", "III. 다른 사람을 위한 기도", "IV. 다른 사람과 함께 드리는 기도", "V. 사다리의 끝"] }, { title: "2. 용서", sublist: ["서문", "I. 너 자신을 용서하기", "II. 파괴를 위한 용서", "III. 구원을 위한 용서"] }, { title: "3. 치유", sublist: ["서문", "I. 질병의 원인", "II. 거짓 치유와 진정한 치유", "III. 분리 대 결합", "IV. 치유의 거룩함"] }]
            }
        ]
    }
];
