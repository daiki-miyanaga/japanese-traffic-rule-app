// 多言語対応の翻訳データ
const translations = {
    ja: {
        // ヘッダー
        'app-title': '🚦 日本の交通ルール',

        // ナビゲーション
        'nav-rules': '交通ルール',
        'nav-signs': '道路標識',
        'nav-quiz': 'クイズ',

        // 交通ルールセクション
        'rules-title': '基本的な交通ルール',
        'rule1-title': '左側通行',
        'rule1-desc': '日本では車は道路の左側を走行します。歩行者も左側通行が推奨されます。',
        'rule2-title': '一時停止',
        'rule2-desc': '「止まれ」の標識がある場所では、必ず一時停止し、安全確認をしてください。',
        'rule3-title': '横断歩道',
        'rule3-desc': '歩行者は横断歩道を渡りましょう。車は横断歩道の歩行者を優先しなければなりません。',
        'rule4-title': '信号を守る',
        'rule4-desc': '赤信号では停止、黄信号では注意、青信号で進行します。信号は必ず守りましょう。',
        'rule5-title': 'ヘルメット着用',
        'rule5-desc': 'バイクや自転車に乗る際は、ヘルメットの着用が義務付けられています。',
        'rule6-title': '飲酒運転禁止',
        'rule6-desc': '飲酒運転は厳しく罰せられます。お酒を飲んだら絶対に運転しないでください。',

        // 道路標識セクション
        'signs-title': '主要な道路標識',
        'sign1-name': '一時停止',
        'sign1-desc': '必ず停止し、左右の安全確認をしてください。',
        'sign2-name': '進入禁止',
        'sign2-desc': 'この標識がある道路への進入は禁止されています。',
        'sign3-name': '速度制限',
        'sign3-desc': '表示された速度を超えて走行してはいけません。',
        'sign4-name': '駐車可',
        'sign4-desc': 'この場所では駐車が許可されています。',
        'sign5-name': '横断歩道',
        'sign5-desc': '歩行者が横断する場所です。歩行者優先で注意してください。',
        'sign6-name': '学校地域',
        'sign6-desc': '学校周辺です。児童に特に注意してください。',

        // クイズセクション
        'quiz-title': '交通ルールクイズ',
        'quiz-submit': '回答する',
        'quiz-next': '次の問題',
        'score-text': 'スコア: ',
        'quiz-correct': '正解です！',
        'quiz-incorrect': '不正解です。正解は: ',

        // フッター
        'footer-text': '© 2026 日本の交通ルール学習アプリ - 安全運転を心がけましょう',

        // クイズ問題
        quizzes: [
            {
                question: '日本では車は道路のどちら側を走行しますか？',
                options: ['右側', '左側', '中央', 'どちらでも良い'],
                correct: 1
            },
            {
                question: '赤信号の時、車はどうすべきですか？',
                options: ['停止する', 'ゆっくり進む', '加速する', '注意して進む'],
                correct: 0
            },
            {
                question: '「止まれ」の標識を見たらどうすべきですか？',
                options: ['速度を落とす', '一時停止する', 'そのまま進む', 'クラクションを鳴らす'],
                correct: 1
            },
            {
                question: '横断歩道で歩行者が待っている時、車はどうすべきですか？',
                options: ['クラクションを鳴らす', '速度を上げて通過する', '停止して歩行者を優先する', '無視する'],
                correct: 2
            },
            {
                question: 'バイクに乗る時、必ず着用しなければならないものは？',
                options: ['サングラス', 'ヘルメット', '手袋', 'マスク'],
                correct: 1
            },
            {
                question: 'お酒を飲んだ後、運転してもいいですか？',
                options: ['少量なら良い', '絶対にダメ', '短距離なら良い', '注意すれば良い'],
                correct: 1
            },
            {
                question: '速度制限標識で「40」と表示されている場合、最高速度は？',
                options: ['時速30km', '時速40km', '時速50km', '時速60km'],
                correct: 1
            },
            {
                question: '進入禁止の標識がある道路に入ることは？',
                options: ['許可されている', '注意すれば良い', '禁止されている', '夜間のみ可能'],
                correct: 2
            }
        ]
    },

    en: {
        // Header
        'app-title': '🚦 Japanese Traffic Rules',

        // Navigation
        'nav-rules': 'Traffic Rules',
        'nav-signs': 'Road Signs',
        'nav-quiz': 'Quiz',

        // Traffic Rules Section
        'rules-title': 'Basic Traffic Rules',
        'rule1-title': 'Drive on Left',
        'rule1-desc': 'In Japan, vehicles drive on the left side of the road. Pedestrians are also recommended to walk on the left.',
        'rule2-title': 'Stop Sign',
        'rule2-desc': 'You must come to a complete stop at stop signs and check for safety.',
        'rule3-title': 'Crosswalk',
        'rule3-desc': 'Pedestrians should use crosswalks. Vehicles must give priority to pedestrians at crosswalks.',
        'rule4-title': 'Obey Signals',
        'rule4-desc': 'Red means stop, yellow means caution, green means go. Always obey traffic signals.',
        'rule5-title': 'Helmet Required',
        'rule5-desc': 'Wearing a helmet is mandatory when riding motorcycles or bicycles.',
        'rule6-title': 'No Drunk Driving',
        'rule6-desc': 'Drunk driving is severely punished. Never drive after drinking alcohol.',

        // Road Signs Section
        'signs-title': 'Major Road Signs',
        'sign1-name': 'Stop',
        'sign1-desc': 'You must stop and check left and right for safety.',
        'sign2-name': 'No Entry',
        'sign2-desc': 'Entry to roads with this sign is prohibited.',
        'sign3-name': 'Speed Limit',
        'sign3-desc': 'You must not exceed the displayed speed.',
        'sign4-name': 'Parking Allowed',
        'sign4-desc': 'Parking is permitted in this area.',
        'sign5-name': 'Crosswalk',
        'sign5-desc': 'This is where pedestrians cross. Give priority to pedestrians.',
        'sign6-name': 'School Zone',
        'sign6-desc': 'Near a school. Pay special attention to children.',

        // Quiz Section
        'quiz-title': 'Traffic Rules Quiz',
        'quiz-submit': 'Submit Answer',
        'quiz-next': 'Next Question',
        'score-text': 'Score: ',
        'quiz-correct': 'Correct!',
        'quiz-incorrect': 'Incorrect. The correct answer is: ',

        // Footer
        'footer-text': '© 2026 Japanese Traffic Rules Learning App - Drive Safely',

        // Quiz Questions
        quizzes: [
            {
                question: 'Which side of the road do vehicles drive on in Japan?',
                options: ['Right side', 'Left side', 'Center', 'Either side'],
                correct: 1
            },
            {
                question: 'What should vehicles do at a red traffic light?',
                options: ['Stop', 'Proceed slowly', 'Accelerate', 'Proceed with caution'],
                correct: 0
            },
            {
                question: 'What should you do when you see a "Stop" sign?',
                options: ['Slow down', 'Come to a complete stop', 'Continue', 'Honk the horn'],
                correct: 1
            },
            {
                question: 'When pedestrians are waiting at a crosswalk, what should vehicles do?',
                options: ['Honk', 'Speed up and pass', 'Stop and give priority to pedestrians', 'Ignore'],
                correct: 2
            },
            {
                question: 'What must you wear when riding a motorcycle?',
                options: ['Sunglasses', 'Helmet', 'Gloves', 'Mask'],
                correct: 1
            },
            {
                question: 'Can you drive after drinking alcohol?',
                options: ['Yes, if small amount', 'Absolutely not', 'Yes, for short distance', 'Yes, if careful'],
                correct: 1
            },
            {
                question: 'If a speed limit sign shows "40", what is the maximum speed?',
                options: ['30 km/h', '40 km/h', '50 km/h', '60 km/h'],
                correct: 1
            },
            {
                question: 'Can you enter a road with a "No Entry" sign?',
                options: ['Allowed', 'With caution', 'Prohibited', 'Only at night'],
                correct: 2
            }
        ]
    },

    zh: {
        // 页首
        'app-title': '🚦 日本交通规则',

        // 导航
        'nav-rules': '交通规则',
        'nav-signs': '道路标志',
        'nav-quiz': '测验',

        // 交通规则部分
        'rules-title': '基本交通规则',
        'rule1-title': '左侧通行',
        'rule1-desc': '在日本，车辆在道路左侧行驶。行人也建议靠左侧行走。',
        'rule2-title': '临时停车',
        'rule2-desc': '在有"停止"标志的地方必须临时停车并确认安全。',
        'rule3-title': '人行横道',
        'rule3-desc': '行人应使用人行横道。车辆必须优先考虑人行横道上的行人。',
        'rule4-title': '遵守信号',
        'rule4-desc': '红灯停，黄灯注意，绿灯行。必须遵守交通信号。',
        'rule5-title': '佩戴头盔',
        'rule5-desc': '骑摩托车或自行车时必须佩戴头盔。',
        'rule6-title': '禁止酒驾',
        'rule6-desc': '酒后驾驶将受到严厉处罚。喝酒后绝对不要开车。',

        // 道路标志部分
        'signs-title': '主要道路标志',
        'sign1-name': '临时停车',
        'sign1-desc': '必须停车并确认左右安全。',
        'sign2-name': '禁止进入',
        'sign2-desc': '禁止进入有此标志的道路。',
        'sign3-name': '限速',
        'sign3-desc': '不得超过显示的速度行驶。',
        'sign4-name': '允许停车',
        'sign4-desc': '此处允许停车。',
        'sign5-name': '人行横道',
        'sign5-desc': '这是行人过马路的地方。请优先考虑行人。',
        'sign6-name': '学校区域',
        'sign6-desc': '学校附近。请特别注意儿童。',

        // 测验部分
        'quiz-title': '交通规则测验',
        'quiz-submit': '提交答案',
        'quiz-next': '下一题',
        'score-text': '得分：',
        'quiz-correct': '正确！',
        'quiz-incorrect': '错误。正确答案是：',

        // 页脚
        'footer-text': '© 2026 日本交通规则学习应用 - 安全驾驶',

        // 测验问题
        quizzes: [
            {
                question: '在日本，车辆在道路的哪一侧行驶？',
                options: ['右侧', '左侧', '中间', '任意一侧'],
                correct: 1
            },
            {
                question: '红灯时车辆应该怎么做？',
                options: ['停车', '缓慢前进', '加速', '小心前进'],
                correct: 0
            },
            {
                question: '看到"停止"标志应该怎么做？',
                options: ['减速', '临时停车', '继续前进', '鸣喇叭'],
                correct: 1
            },
            {
                question: '当行人在人行横道等待时，车辆应该怎么做？',
                options: ['鸣喇叭', '加速通过', '停车并优先让行人', '忽略'],
                correct: 2
            },
            {
                question: '骑摩托车时必须佩戴什么？',
                options: ['墨镜', '头盔', '手套', '口罩'],
                correct: 1
            },
            {
                question: '喝酒后可以开车吗？',
                options: ['少量可以', '绝对不可以', '短距离可以', '小心就可以'],
                correct: 1
            },
            {
                question: '如果限速标志显示"40"，最高速度是多少？',
                options: ['30公里/小时', '40公里/小时', '50公里/小时', '60公里/小时'],
                correct: 1
            },
            {
                question: '可以进入有"禁止进入"标志的道路吗？',
                options: ['允许', '小心就可以', '禁止', '仅夜间可以'],
                correct: 2
            }
        ]
    }
};
