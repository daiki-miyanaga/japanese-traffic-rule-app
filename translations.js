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
        'rule1-desc': '日本では車は道路の左側を走行します。歩行者も左側通行が推奨されます。右側通行違反の場合、反則金: 6,000円、違反点数: 2点。',
        'rule2-title': '一時停止',
        'rule2-desc': '「止まれ」の標識がある場所では、必ず一時停止し、安全確認をしてください。違反した場合、反則金: 7,000円（普通車）、違反点数: 2点。',
        'rule3-title': '横断歩道',
        'rule3-desc': '歩行者は横断歩道を渡りましょう。車は横断歩道の歩行者を優先しなければなりません。横断歩行者妨害の場合、反則金: 9,000円（普通車）、違反点数: 2点。',
        'rule4-title': '信号を守る',
        'rule4-desc': '赤信号では停止、黄信号では注意、青信号で進行します。信号は必ず守りましょう。信号無視の場合、反則金: 9,000円（普通車）、違反点数: 2点。',
        'rule5-title': 'ヘルメット着用',
        'rule5-desc': 'バイクや自転車に乗る際は、ヘルメットの着用が義務付けられています。バイクでヘルメット不着用の場合、反則金: 6,000円、違反点数: 1点。自転車は努力義務ですが、事故時の補償に影響します。',
        'rule6-title': '飲酒運転禁止',
        'rule6-desc': '飲酒運転は厳しく罰せられます。お酒を飲んだら絶対に運転しないでください。酒気帯び運転: 3年以下の懲役または50万円以下の罰金、違反点数: 13-25点、免許取消。酒酔い運転: 5年以下の懲役または100万円以下の罰金。',

        // 道路標識セクション
        'signs-title': '主要な道路標識',
        'sign1-name': '一時停止',
        'sign1-desc': '必ず停止し、左右の安全確認をしてください。違反時の反則金: 7,000円、違反点数: 2点。',
        'sign2-name': '進入禁止',
        'sign2-desc': 'この標識がある道路への進入は禁止されています。違反時の反則金: 7,000円、違反点数: 2点。',
        'sign3-name': '速度制限',
        'sign3-desc': '表示された速度を超えて走行してはいけません。超過速度により反則金が異なります（15km未満: 9,000円、15-20km: 12,000円、20-25km: 15,000円など）。',
        'sign4-name': '駐車禁止',
        'sign4-desc': 'この標識がある場所では駐車が禁止されています。違反時の反則金: 10,000-18,000円、違反点数: 1-2点。',
        'sign5-name': '横断歩道',
        'sign5-desc': '歩行者が横断する場所です。歩行者優先で注意してください。歩行者妨害時の反則金: 9,000円、違反点数: 2点。',
        'sign6-name': '学校地域',
        'sign6-desc': '学校周辺です。児童に特に注意してください。制限速度30km/h以下の場所が多く、違反時の罰則は通常より重くなる場合があります。',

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
        'rule1-desc': 'In Japan, vehicles drive on the left side of the road. Pedestrians are also recommended to walk on the left. Violation: Fine ¥6,000, 2 penalty points.',
        'rule2-title': 'Stop Sign',
        'rule2-desc': 'You must come to a complete stop at stop signs and check for safety. Violation: Fine ¥7,000 (regular car), 2 penalty points.',
        'rule3-title': 'Crosswalk',
        'rule3-desc': 'Pedestrians should use crosswalks. Vehicles must give priority to pedestrians at crosswalks. Violation (failing to yield): Fine ¥9,000 (regular car), 2 penalty points.',
        'rule4-title': 'Obey Signals',
        'rule4-desc': 'Red means stop, yellow means caution, green means go. Always obey traffic signals. Violation (running red light): Fine ¥9,000 (regular car), 2 penalty points.',
        'rule5-title': 'Helmet Required',
        'rule5-desc': 'Wearing a helmet is mandatory when riding motorcycles or bicycles. Violation for motorcycles: Fine ¥6,000, 1 penalty point. For bicycles, it\'s a recommended practice and affects compensation in case of accidents.',
        'rule6-title': 'No Drunk Driving',
        'rule6-desc': 'Drunk driving is severely punished. Never drive after drinking alcohol. DUI: Up to 3 years imprisonment or fine up to ¥500,000, 13-25 penalty points, license revocation. Drunk driving: Up to 5 years imprisonment or fine up to ¥1,000,000.',

        // Road Signs Section
        'signs-title': 'Major Road Signs',
        'sign1-name': 'Stop',
        'sign1-desc': 'You must stop and check left and right for safety. Violation: Fine ¥7,000, 2 penalty points.',
        'sign2-name': 'No Entry',
        'sign2-desc': 'Entry to roads with this sign is prohibited. Violation: Fine ¥7,000, 2 penalty points.',
        'sign3-name': 'Speed Limit',
        'sign3-desc': 'You must not exceed the displayed speed. Fines vary by speed excess (under 15km: ¥9,000, 15-20km: ¥12,000, 20-25km: ¥15,000, etc.).',
        'sign4-name': 'No Parking',
        'sign4-desc': 'Parking is prohibited in areas with this sign. Violation: Fine ¥10,000-18,000, 1-2 penalty points.',
        'sign5-name': 'Crosswalk',
        'sign5-desc': 'This is where pedestrians cross. Give priority to pedestrians. Violation: Fine ¥9,000, 2 penalty points.',
        'sign6-name': 'School Zone',
        'sign6-desc': 'Near a school. Pay special attention to children. Speed limit is often 30km/h or less, and penalties may be stricter.',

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
        'rule1-desc': '在日本，车辆在道路左侧行驶。行人也建议靠左侧行走。违规时罚款：6,000日元，违规点数：2点。',
        'rule2-title': '临时停车',
        'rule2-desc': '在有"停止"标志的地方必须临时停车并确认安全。违规时罚款：7,000日元（普通车），违规点数：2点。',
        'rule3-title': '人行横道',
        'rule3-desc': '行人应使用人行横道。车辆必须优先考虑人行横道上的行人。妨碍行人通行时罚款：9,000日元（普通车），违规点数：2点。',
        'rule4-title': '遵守信号',
        'rule4-desc': '红灯停，黄灯注意，绿灯行。必须遵守交通信号。闯红灯时罚款：9,000日元（普通车），违规点数：2点。',
        'rule5-title': '佩戴头盔',
        'rule5-desc': '骑摩托车或自行车时必须佩戴头盔。摩托车未佩戴头盔时罚款：6,000日元，违规点数：1点。自行车虽为建议义务，但事故时会影响赔偿。',
        'rule6-title': '禁止酒驾',
        'rule6-desc': '酒后驾驶将受到严厉处罚。喝酒后绝对不要开车。酒后驾驶：3年以下有期徒刑或50万日元以下罚款，违规点数：13-25点，吊销驾照。醉酒驾驶：5年以下有期徒刑或100万日元以下罚款。',

        // 道路标志部分
        'signs-title': '主要道路标志',
        'sign1-name': '临时停车',
        'sign1-desc': '必须停车并确认左右安全。违规时罚款：7,000日元，违规点数：2点。',
        'sign2-name': '禁止进入',
        'sign2-desc': '禁止进入有此标志的道路。违规时罚款：7,000日元，违规点数：2点。',
        'sign3-name': '限速',
        'sign3-desc': '不得超过显示的速度行驶。超速罚款根据超速程度而异（15公里以下：9,000日元，15-20公里：12,000日元，20-25公里：15,000日元等）。',
        'sign4-name': '禁止停车',
        'sign4-desc': '此标志区域禁止停车。违规时罚款：10,000-18,000日元，违规点数：1-2点。',
        'sign5-name': '人行横道',
        'sign5-desc': '这是行人过马路的地方。请优先考虑行人。妨碍行人时罚款：9,000日元，违规点数：2点。',
        'sign6-name': '学校区域',
        'sign6-desc': '学校附近。请特别注意儿童。限速通常为30公里/小时或更低，违规时处罚可能更严格。',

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
