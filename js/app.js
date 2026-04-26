(function() {
    'use strict';

    const STORAGE_KEYS = {
        PETS: 'petHealthManager_pets',
        CARE_PLANS: 'petHealthManager_carePlans',
        HEALTH_RECORDS: 'petHealthManager_healthRecords',
        SUPPLIES: 'petHealthManager_supplies',
        CURRENT_PET: 'petHealthManager_currentPet'
    };

    const CARE_PLAN_TYPES = {
        'vaccine': '疫苗接种',
        'internal-deworm': '体内驱虫',
        'external-deworm': '体外驱虫',
        'medication': '喂药',
        'checkup': '体检',
        'grooming': '毛发护理',
        'dental': '口腔护理'
    };

    const SUPPLY_CATEGORIES = {
        'food': '食品',
        'medicine': '药品',
        'supplies': '用品'
    };

    const APPETITE_LABELS = {
        'normal': '正常',
        'good': '良好',
        'poor': '较差',
        'none': '无食欲'
    };

    const GUIDE_DATA = {
        kitten: {
            title: '幼猫养护指南 (0-12个月)',
            content: `
                <div class="guide-section">
                    <h3>饮食营养</h3>
                    <ul>
                        <li><strong>0-4周：</strong>母乳喂养为主，必要时使用专用猫奶粉</li>
                        <li><strong>4-8周：</strong>逐步过渡到幼猫奶糕粮，保持少量多餐</li>
                        <li><strong>2-4个月：</strong>每日喂食4-5次，选择高品质幼猫粮</li>
                        <li><strong>4-12个月：</strong>每日喂食3-4次，逐步减少喂食频率</li>
                        <li><strong>饮水：</strong>保持新鲜清洁饮水，建议使用流动饮水机</li>
                        <li><strong>禁忌：</strong>不可喂食牛奶、洋葱、巧克力、葡萄等有毒食物</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>疫苗接种计划</h3>
                    <ul>
                        <li><strong>6-8周：</strong>第一次猫三联疫苗（猫瘟、猫鼻支、猫杯状病毒）</li>
                        <li><strong>10-12周：</strong>第二次猫三联疫苗加强</li>
                        <li><strong>14-16周：</strong>第三次猫三联疫苗 + 狂犬疫苗</li>
                        <li><strong>之后每年：</strong>加强疫苗一次</li>
                        <li><strong>注意事项：</strong>接种后一周内避免洗澡和外出</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>驱虫计划</h3>
                    <ul>
                        <li><strong>体内驱虫：</strong>2个月开始，每月一次至6个月，之后每3个月一次</li>
                        <li><strong>体外驱虫：</strong>3个月开始，每月一次（夏季建议增加频率）</li>
                        <li><strong>内外同驱：</strong>可选择内外同驱产品，如大宠爱、博来恩等</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>日常护理</h3>
                    <ul>
                        <li><strong>梳毛：</strong>短毛猫每周2-3次，长毛猫每日1次</li>
                        <li><strong>剪指甲：</strong>每2周一次，注意避免剪到血线</li>
                        <li><strong>洁齿：</strong>每周2-3次，使用专用猫用牙膏和牙刷</li>
                        <li><strong>清洁耳朵：</strong>每周检查一次，必要时使用洗耳液清洁</li>
                        <li><strong>洗澡：</strong>幼猫3个月后再洗澡，之后每2-3月一次</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>社会化训练</h3>
                    <ul>
                        <li><strong>2-7周：</strong>黄金社会化期，多接触不同环境和人</li>
                        <li><strong>猫砂训练：</strong>3-4周开始，放置在猫砂盆中引导使用</li>
                        <li><strong>社交化：</strong>温和接触其他宠物和陌生人</li>
                        <li><strong>玩耍互动：</strong>每日15-30分钟互动游戏，使用逗猫棒等玩具</li>
                    </ul>
                </div>
            `
        },
        'kitten-adult': {
            title: '成猫养护指南 (1-7岁)',
            content: `
                <div class="guide-section">
                    <h3>饮食管理</h3>
                    <ul>
                        <li><strong>喂食频率：</strong>每日2-3次，定时定量</li>
                        <li><strong>营养需求：</strong>选择优质成猫粮，蛋白质含量30%以上</li>
                        <li><strong>体重控制：</strong>定期称重，避免肥胖（理想体重因品种而异）</li>
                        <li><strong>特殊需求：</strong>室内猫选择低热量粮，活动量大的增加营养</li>
                        <li><strong>禁忌食物：</strong>洋葱、大蒜、巧克力、葡萄、酒精、生鱼</li>
                        <li><strong>饮水：</strong>每日更换新鲜饮水，鼓励多喝水预防泌尿疾病</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>疫苗与驱虫</h3>
                    <ul>
                        <li><strong>疫苗加强：</strong>每年进行一次猫三联和狂犬疫苗加强</li>
                        <li><strong>体内驱虫：</strong>每3个月一次（室内猫），外出猫建议每月一次</li>
                        <li><strong>体外驱虫：</strong>每月一次，春夏季可增加频率</li>
                        <li><strong>记录：</strong>使用本应用记录每次免疫和驱虫时间</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>健康监测</h3>
                    <ul>
                        <li><strong>体重：</strong>每月称重1-2次，记录体重变化</li>
                        <li><strong>体温：</strong>正常体温38-39.2°C，异常及时就医</li>
                        <li><strong>食欲：</strong>注意食欲变化，连续24小时不进食需就医</li>
                        <li><strong>排泄：</strong>观察猫砂变化，异常及时检查</li>
                        <li><strong>体检：</strong>每年至少一次全面体检，7岁以上建议每半年一次</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>日常护理要点</h3>
                    <ul>
                        <li><strong>梳毛：</strong>定期梳毛减少毛球，长毛猫每日梳毛</li>
                        <li><strong>口腔护理：</strong>每周2-3次刷牙，预防牙结石</li>
                        <li><strong>指甲护理：</strong>每2周修剪一次</li>
                        <li><strong>环境：</strong>保持猫砂盆清洁，每日清理</li>
                        <li><strong>运动：</strong>每日互动游戏30分钟以上，保持身心健康</li>
                    </ul>
                </div>
            `
        },
        puppy: {
            title: '幼犬养护指南 (0-12个月)',
            content: `
                <div class="guide-section">
                    <h3>饮食营养</h3>
                    <ul>
                        <li><strong>0-4周：</strong>母乳喂养，必要时使用专用犬奶粉</li>
                        <li><strong>4-8周：</strong>逐步过渡到幼犬奶糕粮，浸泡软化后喂食</li>
                        <li><strong>2-4个月：</strong>每日喂食4次，选择优质幼犬粮</li>
                        <li><strong>4-6个月：</strong>每日喂食3次，逐步增加食物硬度</li>
                        <li><strong>6-12个月：</strong>每日喂食2-3次，根据品种调整食量</li>
                        <li><strong>大型犬：</strong>选择大型犬专用粮，控制生长速度</li>
                        <li><strong>禁忌：</strong>巧克力、葡萄、洋葱、木糖醇、生面团</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>疫苗接种</h3>
                    <ul>
                        <li><strong>6-8周：</strong>第一次犬二联/四联疫苗</li>
                        <li><strong>10-12周：</strong>第二次犬六联/八联疫苗</li>
                        <li><strong>14-16周：</strong>第三次犬六联/八联 + 狂犬疫苗</li>
                        <li><strong>加强免疫：</strong>之后每年加强一次</li>
                        <li><strong>注意事项：</strong>完成全部疫苗前避免接触陌生犬只和外出</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>驱虫与日常护理</h3>
                    <ul>
                        <li><strong>体内驱虫：</strong>2周龄开始，每2周一次至2个月，之后每月一次</li>
                        <li><strong>体外驱虫：</strong>1个月开始，每月一次</li>
                        <li><strong>洗澡：</strong>完成全部疫苗后开始，每2-4周一次</li>
                        <li><strong>梳毛：</strong>每周2-3次，长毛品种每日梳毛</li>
                        <li><strong>剪指甲：</strong>每2周一次</li>
                        <li><strong>牙齿护理：</strong>3个月开始使用犬用牙刷清洁</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>社会化与训练</h3>
                    <ul>
                        <li><strong>3-14周：</strong>黄金社会化期，接触各种环境和声音</li>
                        <li><strong>基本训练：</strong>8周开始坐下、等待、召回等基础训练</li>
                        <li><strong>如厕训练：</strong>建立固定排泄区域和时间</li>
                        <li><strong>社交：</strong>完成疫苗后逐步接触其他温和犬只</li>
                        <li><strong>运动：</strong>根据品种和年龄调整，幼犬避免过度运动</li>
                        <li><strong>正向强化：</strong>使用零食和表扬进行正向训练</li>
                    </ul>
                </div>
            `
        },
        'puppy-adult': {
            title: '成犬养护指南 (1-7岁)',
            content: `
                <div class="guide-section">
                    <h3>饮食管理</h3>
                    <ul>
                        <li><strong>喂食频率：</strong>每日2次，定时定量</li>
                        <li><strong>营养配比：</strong>蛋白质20-25%，脂肪10-15%</li>
                        <li><strong>品种差异：</strong>小型犬代谢快可适当增加喂食次数</li>
                        <li><strong>体重管理：</strong>定期称重，保持理想体态</li>
                        <li><strong>特殊需求：</strong>活动量大的工作犬增加热量摄入</li>
                        <li><strong>补充品：</strong>根据需要补充鱼油、关节保健等</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>健康维护</h3>
                    <ul>
                        <li><strong>疫苗加强：</strong>每年一次犬多联疫苗和狂犬疫苗</li>
                        <li><strong>驱虫：</strong>体内每3个月一次，体外每月一次</li>
                        <li><strong>体检：</strong>每年至少一次全面体检</li>
                        <li><strong>牙齿：</strong>每日刷牙或每周2-3次，预防牙周病</li>
                        <li><strong>耳朵：</strong>每周检查清洁，长耳犬特别注意</li>
                        <li><strong>指甲：</strong>每2-3周修剪一次</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>运动与训练</h3>
                    <ul>
                        <li><strong>运动量：</strong>小型犬每日30-60分钟，中大型犬每日1-2小时</li>
                        <li><strong>散步：</strong>每日至少2次，保持社交和活动</li>
                        <li><strong>互动游戏：</strong>扔球、拔河等互动游戏增进感情</li>
                        <li><strong>持续训练：</strong>复习基本指令，学习新技能</li>
                        <li><strong>心理健康：</strong>避免长时间独处，提供安全舒适的休息环境</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>日常护理</h3>
                    <ul>
                        <li><strong>梳毛：</strong>根据品种每周2-7次</li>
                        <li><strong>洗澡：</strong>每4-6周一次，使用犬用沐浴露</li>
                        <li><strong>眼部护理：</strong>每日清洁眼部分泌物</li>
                        <li><strong>皮肤检查：</strong>定期皮肤检查，发现异常及时就医</li>
                        <li><strong>季节护理：</strong>夏季防暑，冬季保暖</li>
                    </ul>
                </div>
            `
        },
        emergency: {
            title: '应急处置指南',
            content: `
                <div class="guide-section">
                    <h3>呕吐应急处理</h3>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 1：观察情况</div>
                        <p>记录呕吐频率、呕吐物内容（食物、黄色胆汁、带血等）、是否伴随腹泻</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 2：禁食禁水</div>
                        <p>禁食12-24小时（幼宠缩短至6-12小时），禁水2-4小时后少量给予</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 3：逐步恢复</div>
                        <p>呕吐停止后，先给予少量温水，无异常后给予清淡易消化食物（如白米饭+鸡胸肉）</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 4：就医判断</div>
                        <p>如持续呕吐超过24小时、呕吐物带血、精神极差、腹部疼痛，立即就医</p>
                    </div>
                </div>
                <div class="guide-section">
                    <h3>腹泻应急处理</h3>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 1：评估症状</div>
                        <p>观察粪便状态（稀软、水样、带血、带黏液）、频率、是否伴随呕吐或发热</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 2：饮食调整</div>
                        <p>禁食12小时后，给予清淡饮食（白米饭+煮鸡胸肉），少量多餐</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 3：补液防脱水</div>
                        <p>确保充足饮水，严重时可给予宠物专用电解质水</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 4：就医指征</div>
                        <p>血便、持续腹泻超过2天、幼宠腹泻、伴随精神萎靡或发热，立即就医</p>
                    </div>
                </div>
                <div class="guide-section">
                    <h3>外伤应急处理</h3>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 1：安全处理</div>
                        <p>安抚宠物情绪，必要时使用毛巾包裹或佩戴嘴套，防止因疼痛咬人</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 2：止血</div>
                        <p>使用干净纱布或毛巾按压伤口5-10分钟，避免频繁松开查看</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 3：清洁消毒</div>
                        <p>出血控制后，用生理盐水冲洗伤口，使用碘伏消毒（避免酒精刺激性大）</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 4：包扎与就医</div>
                        <p>轻微伤口可简单包扎观察；深伤口、大出血、骨折等立即就医</p>
                    </div>
                </div>
                <div class="guide-section">
                    <h3>中暑应急处理</h3>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 1：移至阴凉处</div>
                        <p>立即将宠物转移至阴凉通风处或空调房间</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 2：物理降温</div>
                        <p>用湿毛巾敷在颈部、腋下、大腿根部，用常温水擦拭身体（避免冰水刺激）</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 3：补充水分</div>
                        <p>提供常温水少量多次饮用，不要强迫</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 4：紧急就医</div>
                        <p>如出现抽搐、昏迷、呼吸急促等症状，在降温同时立即送医</p>
                    </div>
                </div>
                <div class="guide-section">
                    <h3>误食有毒物质</h3>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 1：确认毒物</div>
                        <p>尽可能确认误食物品种类、数量和时间，保留包装或样本</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 2：不要盲目催吐</div>
                        <p>不要自行催吐，某些物质催吐会加重伤害（如腐蚀性物质）</p>
                    </div>
                    <div class="emergency-step">
                        <div class="emergency-step-number">步骤 3：立即就医</div>
                        <p>携带毒物信息立即前往宠物医院，告知医生误食情况</p>
                    </div>
                </div>
                <div class="guide-section">
                    <h3>常见中毒物质</h3>
                    <ul>
                        <li><strong>人类药物：</strong>布洛芬、对乙酰氨基酚（泰诺）对猫狗有剧毒</li>
                        <li><strong>食物：</strong>巧克力、葡萄、洋葱、大蒜、木糖醇、咖啡、酒精</li>
                        <li><strong>植物：</strong>百合花（对猫剧毒）、绿萝、滴水观音</li>
                        <li><strong>化学品：</strong>防冻液、老鼠药、杀虫剂、清洁剂</li>
                    </ul>
                </div>
            `
        },
        nutrition: {
            title: '科学营养喂养指南',
            content: `
                <div class="guide-section">
                    <h3>猫的饮食营养</h3>
                    <h4>营养需求</h4>
                    <ul>
                        <li><strong>蛋白质：</strong>猫是纯肉食动物，需要高蛋白饮食（成猫30%以上，幼猫35%以上）</li>
                        <li><strong>牛磺酸：</strong>必需氨基酸，缺乏会导致失明和心脏病</li>
                        <li><strong>脂肪：</strong>提供必需脂肪酸，维持毛发光泽</li>
                        <li><strong>水分：</strong>猫渴感低，需鼓励饮水，湿粮可补充水分</li>
                    </ul>
                    <h4>饮食建议</h4>
                    <ul>
                        <li>主食选择优质猫粮（干粮/湿粮搭配更佳）</li>
                        <li>可适当添加煮熟的鸡胸肉、三文鱼等</li>
                        <li>避免长期单一食物，保持饮食多样化</li>
                        <li>换粮需7-10天逐步过渡，避免肠胃不适</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>狗的饮食营养</h3>
                    <h4>营养需求</h4>
                    <ul>
                        <li><strong>蛋白质：</strong>成犬20-25%，幼犬25-30%，工作犬可更高</li>
                        <li><strong>碳水化合物：</strong>提供能量，但不宜过量</li>
                        <li><strong>脂肪：</strong>10-15%，维持皮肤和毛发健康</li>
                        <li><strong>钙磷比：</strong>理想比例1.2:1，对骨骼发育重要</li>
                    </ul>
                    <h4>饮食建议</h4>
                    <ul>
                        <li>根据品种、年龄、活动量选择合适狗粮</li>
                        <li>可添加适量熟蔬菜（胡萝卜、南瓜、西兰花）</li>
                        <li>避免人类餐桌食物，高盐高油不利于健康</li>
                        <li>大型犬幼犬期控制钙摄入，避免生长过快</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>营养补充品</h3>
                    <ul>
                        <li><strong>鱼油：</strong>富含Omega-3，有益皮肤、毛发、关节和心血管健康</li>
                        <li><strong>益生菌：</strong>调节肠胃，改善消化，适合肠胃敏感宠物</li>
                        <li><strong>关节保健：</strong>葡萄糖胺、软骨素，适合大型犬和老年宠物</li>
                        <li><strong>化毛膏：</strong>长毛猫必备，帮助排出毛球</li>
                        <li><strong>维生素：</strong>在医生建议下补充，避免过量</li>
                    </ul>
                </div>
                <div class="guide-section">
                    <h3>禁忌食物清单</h3>
                    <h4>猫狗共禁</h4>
                    <ul>
                        <li>巧克力（含可可碱，可导致中毒）</li>
                        <li>洋葱、大蒜（破坏红细胞，导致贫血）</li>
                        <li>葡萄及葡萄干（导致肾衰竭）</li>
                        <li>木糖醇（常见于无糖口香糖，导致低血糖）</li>
                        <li>酒精、咖啡、茶</li>
                        <li>生面团（在胃内膨胀）</li>
                    </ul>
                    <h4>猫特别注意</h4>
                    <ul>
                        <li>百合花（任何部分都有剧毒）</li>
                        <li>牛奶（多数猫乳糖不耐受）</li>
                        <li>生鱼（含硫胺素酶，破坏维生素B1）</li>
                    </ul>
                </div>
            `
        }
    };

    let appState = {
        currentPetId: null,
        currentModule: 'pet-profiles',
        pets: [],
        carePlans: [],
        healthRecords: [],
        supplies: []
    };

    function init() {
        loadData();
        bindEvents();
        renderCurrentPetSelector();
        switchModule('pet-profiles');
        checkReminders();
    }

    function loadData() {
        try {
            appState.pets = JSON.parse(localStorage.getItem(STORAGE_KEYS.PETS)) || [];
            appState.carePlans = JSON.parse(localStorage.getItem(STORAGE_KEYS.CARE_PLANS)) || [];
            appState.healthRecords = JSON.parse(localStorage.getItem(STORAGE_KEYS.HEALTH_RECORDS)) || [];
            appState.supplies = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUPPLIES)) || [];
            appState.currentPetId = localStorage.getItem(STORAGE_KEYS.CURRENT_PET);
        } catch (e) {
            console.error('加载数据失败:', e);
            appState.pets = [];
            appState.carePlans = [];
            appState.healthRecords = [];
            appState.supplies = [];
        }

        if (appState.currentPetId && !appState.pets.find(p => p.id === appState.currentPetId)) {
            appState.currentPetId = null;
        }
    }

    function saveData() {
        try {
            localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(appState.pets));
            localStorage.setItem(STORAGE_KEYS.CARE_PLANS, JSON.stringify(appState.carePlans));
            localStorage.setItem(STORAGE_KEYS.HEALTH_RECORDS, JSON.stringify(appState.healthRecords));
            localStorage.setItem(STORAGE_KEYS.SUPPLIES, JSON.stringify(appState.supplies));
            if (appState.currentPetId) {
                localStorage.setItem(STORAGE_KEYS.CURRENT_PET, appState.currentPetId);
            } else {
                localStorage.removeItem(STORAGE_KEYS.CURRENT_PET);
            }
        } catch (e) {
            console.error('保存数据失败:', e);
            showToast('数据保存失败，请检查浏览器存储空间', 'error');
        }
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    function formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function formatDateDisplay(date) {
        if (!date) return '';
        const d = new Date(date);
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    }

    function calculateAge(birthday) {
        const birth = new Date(birthday);
        const now = new Date();
        let months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
        
        if (months < 1) {
            const days = Math.floor((now - birth) / (1000 * 60 * 60 * 24));
            return `${days}天`;
        }
        
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;
        
        if (years >= 1) {
            return remainingMonths > 0 ? `${years}岁${remainingMonths}个月` : `${years}岁`;
        }
        return `${months}个月`;
    }

    function bindEvents() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function() {
                switchModule(this.dataset.module);
            });
        });

        document.getElementById('add-pet-btn').addEventListener('click', openPetModal);
        document.getElementById('add-pet-card-btn').addEventListener('click', openPetModal);
        document.getElementById('add-care-plan-btn').addEventListener('click', openCarePlanModal);
        document.getElementById('add-health-record-btn').addEventListener('click', openHealthRecordModal);
        document.getElementById('add-supply-btn').addEventListener('click', openSupplyModal);

        document.getElementById('pet-form').addEventListener('submit', savePet);
        document.getElementById('care-plan-form').addEventListener('submit', saveCarePlan);
        document.getElementById('health-record-form').addEventListener('submit', saveHealthRecord);
        document.getElementById('supply-form').addEventListener('submit', saveSupply);

        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                this.closest('.modal').classList.remove('show');
            });
        });

        document.querySelectorAll('.cancel-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                this.closest('.modal').classList.remove('show');
            });
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('show');
                }
            });
        });

        document.getElementById('health-record-type').addEventListener('change', function() {
            const medicalFields = document.getElementById('medical-fields');
            const healthDataFields = document.getElementById('health-data-fields');
            
            if (this.value === 'medical') {
                medicalFields.style.display = 'block';
                healthDataFields.style.display = 'none';
            } else {
                medicalFields.style.display = 'none';
                healthDataFields.style.display = 'block';
            }
        });

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                document.getElementById(this.dataset.tab === 'medical' ? 'medical-records' : 
                                       this.dataset.tab === 'health-data' ? 'health-data' : 'timeline-content').classList.add('active');
            });
        });

        document.getElementById('care-plan-status-filter').addEventListener('change', renderCarePlans);
        document.getElementById('supply-category-filter').addEventListener('change', renderSupplies);
        document.getElementById('supply-status-filter').addEventListener('change', renderSupplies);

        document.querySelectorAll('.guide-category-card').forEach(card => {
            card.addEventListener('click', function() {
                openGuideModal(this.dataset.category);
            });
        });

        document.getElementById('current-pet-selector').addEventListener('change', function() {
            appState.currentPetId = this.value || null;
            saveData();
            refreshAllModules();
        });

        document.querySelectorAll('[data-delete-action]').forEach(el => {
            el.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        });
    }

    function switchModule(moduleId) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.module === moduleId);
        });
        document.querySelectorAll('.module').forEach(mod => {
            mod.classList.toggle('active', mod.id === moduleId);
        });
        appState.currentModule = moduleId;
        refreshModule(moduleId);
    }

    function refreshAllModules() {
        refreshModule(appState.currentModule);
    }

    function refreshModule(moduleId) {
        switch (moduleId) {
            case 'pet-profiles':
                renderPetCards();
                break;
            case 'care-plans':
                renderCarePlans();
                break;
            case 'health-records':
                renderHealthRecords();
                break;
            case 'supplies':
                renderSupplies();
                break;
        }
    }

    function renderCurrentPetSelector() {
        const selector = document.getElementById('current-pet-selector');
        selector.innerHTML = '<option value="">-- 选择宠物 --</option>';
        appState.pets.forEach(pet => {
            selector.innerHTML += `<option value="${pet.id}" ${pet.id === appState.currentPetId ? 'selected' : ''}>${pet.name} (${pet.breed})</option>`;
        });
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = { success: '&#10004;', warning: '&#9888;', error: '&#10060;' };
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || '&#10004;'}</span>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Pet Profile Module
    function openPetModal(petId = null) {
        const modal = document.getElementById('pet-modal');
        const form = document.getElementById('pet-form');
        form.reset();
        document.getElementById('pet-id').value = '';

        if (petId) {
            const pet = appState.pets.find(p => p.id === petId);
            if (pet) {
                document.getElementById('pet-id').value = pet.id;
                document.getElementById('pet-name').value = pet.name;
                document.getElementById('pet-species').value = pet.species;
                document.getElementById('pet-breed').value = pet.breed;
                document.getElementById('pet-gender').value = pet.gender;
                document.getElementById('pet-birthday').value = pet.birthday;
                document.getElementById('pet-weight').value = pet.weight;
                document.getElementById('pet-neutered').value = pet.neutered ? 'yes' : 'no';
                document.getElementById('pet-allergies').value = pet.allergies || '';
                document.getElementById('pet-medical-history').value = pet.medicalHistory || '';
            }
        }

        modal.classList.add('show');
    }

    function savePet(e) {
        e.preventDefault();
        
        const petData = {
            id: document.getElementById('pet-id').value,
            name: document.getElementById('pet-name').value,
            species: document.getElementById('pet-species').value,
            breed: document.getElementById('pet-breed').value,
            gender: document.getElementById('pet-gender').value,
            birthday: document.getElementById('pet-birthday').value,
            weight: parseFloat(document.getElementById('pet-weight').value),
            neutered: document.getElementById('pet-neutered').value === 'yes',
            allergies: document.getElementById('pet-allergies').value,
            medicalHistory: document.getElementById('pet-medical-history').value
        };

        if (petData.id) {
            const index = appState.pets.findIndex(p => p.id === petData.id);
            if (index !== -1) {
                appState.pets[index] = { ...appState.pets[index], ...petData };
            }
            showToast('宠物信息已更新');
        } else {
            petData.id = generateId();
            petData.createdAt = new Date().toISOString();
            appState.pets.push(petData);
            if (!appState.currentPetId) {
                appState.currentPetId = petData.id;
            }
            showToast('宠物添加成功');
        }

        saveData();
        renderCurrentPetSelector();
        renderPetCards();
        document.getElementById('pet-modal').classList.remove('show');
    }

    function deletePet(petId) {
        if (confirm('确定要删除该宠物档案吗？所有相关数据也将被删除。')) {
            appState.pets = appState.pets.filter(p => p.id !== petId);
            appState.carePlans = appState.carePlans.filter(cp => cp.petId !== petId);
            appState.healthRecords = appState.healthRecords.filter(hr => hr.petId !== petId);
            appState.supplies = appState.supplies.filter(s => s.petId !== petId);
            
            if (appState.currentPetId === petId) {
                appState.currentPetId = appState.pets.length > 0 ? appState.pets[0].id : null;
            }
            
            saveData();
            renderCurrentPetSelector();
            renderPetCards();
            showToast('宠物已删除', 'warning');
        }
    }

    function renderPetCards() {
        const container = document.getElementById('pet-cards-container');
        
        if (appState.pets.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128062;</div>
                    <h3>还没有添加宠物</h3>
                    <p>点击上方"添加宠物"开始创建宠物档案</p>
                </div>
            `;
            return;
        }

        container.innerHTML = appState.pets.map(pet => `
            <div class="pet-card" onclick="app.selectPet('${pet.id}')">
                <div class="pet-card-header">
                    <div class="pet-avatar">${pet.species === 'cat' ? '&#128049;' : '&#128054;'}</div>
                    <div class="pet-actions">
                        <button class="action-btn" onclick="event.stopPropagation(); app.editPet('${pet.id}')" title="编辑">&#9998;</button>
                        <button class="action-btn delete" onclick="event.stopPropagation(); app.deletePet('${pet.id}')" title="删除">&#128465;</button>
                    </div>
                </div>
                <h3>${pet.name}</h3>
                <div class="pet-card-info">
                    <span class="info-tag">${pet.breed}</span>
                    <span class="info-tag">${pet.gender === 'male' ? '♂ 公' : '♀ 母'}</span>
                    <span class="info-tag">${calculateAge(pet.birthday)}</span>
                    <span class="info-tag">${pet.weight}kg</span>
                    <span class="info-tag">${pet.neutered ? '已绝育' : '未绝育'}</span>
                </div>
            </div>
        `).join('');
    }

    function selectPet(petId) {
        appState.currentPetId = petId;
        saveData();
        renderCurrentPetSelector();
        showToast('已切换到当前宠物');
    }

    function editPet(petId) {
        openPetModal(petId);
    }

    // Care Plan Module
    function openCarePlanModal(planId = null) {
        if (!appState.currentPetId) {
            showToast('请先选择或添加一只宠物', 'warning');
            return;
        }

        const modal = document.getElementById('care-plan-modal');
        const form = document.getElementById('care-plan-form');
        form.reset();
        document.getElementById('care-plan-id').value = '';
        document.getElementById('care-plan-start-date').value = formatDate(new Date());

        if (planId) {
            const plan = appState.carePlans.find(p => p.id === planId);
            if (plan) {
                document.getElementById('care-plan-id').value = plan.id;
                document.getElementById('care-plan-type').value = plan.type;
                document.getElementById('care-plan-name').value = plan.name;
                document.getElementById('care-plan-start-date').value = plan.startDate;
                document.getElementById('care-plan-frequency').value = plan.frequency;
                document.getElementById('care-plan-notes').value = plan.notes || '';
            }
        }

        modal.classList.add('show');
    }

    function saveCarePlan(e) {
        e.preventDefault();
        
        const planData = {
            id: document.getElementById('care-plan-id').value,
            petId: appState.currentPetId,
            type: document.getElementById('care-plan-type').value,
            name: document.getElementById('care-plan-name').value,
            startDate: document.getElementById('care-plan-start-date').value,
            frequency: document.getElementById('care-plan-frequency').value,
            notes: document.getElementById('care-plan-notes').value
        };

        if (planData.id) {
            const index = appState.carePlans.findIndex(p => p.id === planData.id);
            if (index !== -1) {
                appState.carePlans[index] = { ...appState.carePlans[index], ...planData };
            }
            showToast('养护计划已更新');
        } else {
            planData.id = generateId();
            planData.createdAt = new Date().toISOString();
            planData.completed = false;
            appState.carePlans.push(planData);
            showToast('养护计划添加成功');
        }

        saveData();
        renderCarePlans();
        document.getElementById('care-plan-modal').classList.remove('show');
    }

    function deleteCarePlan(planId) {
        if (confirm('确定要删除该养护计划吗？')) {
            appState.carePlans = appState.carePlans.filter(p => p.id !== planId);
            saveData();
            renderCarePlans();
            showToast('养护计划已删除', 'warning');
        }
    }

    function toggleCarePlanStatus(planId) {
        const plan = appState.carePlans.find(p => p.id === planId);
        if (plan) {
            plan.completed = !plan.completed;
            plan.completedAt = plan.completed ? new Date().toISOString() : null;
            saveData();
            renderCarePlans();
            showToast(plan.completed ? '已标记为完成' : '已标记为未完成');
        }
    }

    function getCarePlanStatus(plan) {
        if (plan.completed) return 'completed';
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const startDate = new Date(plan.startDate);
        
        if (startDate < today && plan.frequency === 'once') return 'overdue';
        
        if (plan.frequency !== 'once') {
            let nextDate = new Date(plan.startDate);
            while (nextDate < today) {
                nextDate = getNextDate(nextDate, plan.frequency);
            }
            if (nextDate > today) {
                const daysUntil = Math.floor((nextDate - today) / (1000 * 60 * 60 * 24));
                if (daysUntil <= 3) return 'pending';
            }
        }
        
        return 'pending';
    }

    function getNextDate(currentDate, frequency) {
        const next = new Date(currentDate);
        switch (frequency) {
            case 'daily': next.setDate(next.getDate() + 1); break;
            case 'weekly': next.setDate(next.getDate() + 7); break;
            case 'monthly': next.setMonth(next.getMonth() + 1); break;
            case 'quarterly': next.setMonth(next.getMonth() + 3); break;
            case 'yearly': next.setFullYear(next.getFullYear() + 1); break;
            default: break;
        }
        return next;
    }

    function getNextDueDate(plan) {
        if (plan.completed && plan.frequency === 'once') return plan.startDate;
        
        let date = new Date(plan.startDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (plan.completed && plan.frequency !== 'once') {
            date = getNextDate(date, plan.frequency);
            while (date <= today) {
                date = getNextDate(date, plan.frequency);
            }
            return formatDate(date);
        }
        
        while (date < today && plan.frequency !== 'once') {
            date = getNextDate(date, plan.frequency);
        }
        
        return formatDate(date);
    }

    function renderCarePlans() {
        const plans = appState.carePlans.filter(p => p.petId === appState.currentPetId);
        const container = document.getElementById('care-plans-container');
        const remindersContainer = document.getElementById('reminders-container');
        const filter = document.getElementById('care-plan-status-filter').value;

        if (plans.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128203;</div>
                    <h3>暂无养护计划</h3>
                    <p>点击上方"添加计划"创建养护计划</p>
                </div>
            `;
            remindersContainer.innerHTML = '';
            return;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const plansWithStatus = plans.map(plan => ({
            ...plan,
            status: getCarePlanStatus(plan),
            nextDueDate: getNextDueDate(plan)
        }));

        const filteredPlans = filter === 'all' ? plansWithStatus : plansWithStatus.filter(p => p.status === filter);

        const reminders = plansWithStatus.filter(p => {
            if (p.status === 'completed') return false;
            if (p.status === 'overdue') return true;
            
            const dueDate = new Date(p.nextDueDate);
            const daysUntil = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
            return daysUntil <= 3 && daysUntil >= 0;
        });

        if (reminders.length > 0) {
            remindersContainer.innerHTML = `
                <h3 style="margin-bottom:12px;color:var(--primary-dark);">&#9888; 即将到期/已过期</h3>
                ${reminders.map(plan => `
                    <div class="reminder-item ${plan.status === 'overdue' ? 'overdue' : ''}">
                        <div class="reminder-content">
                            <div class="reminder-title">${CARE_PLAN_TYPES[plan.type]} - ${plan.name}</div>
                            <div class="reminder-date">
                                ${plan.status === 'overdue' ? '已过期，' : '还有'} 
                                ${plan.status === 'overdue' ? '请尽快完成' : formatDateDisplay(plan.nextDueDate)}
                            </div>
                        </div>
                        <button class="btn btn-success" onclick="app.toggleCarePlanStatus('${plan.id}')">完成</button>
                    </div>
                `).join('')}
            `;
        } else {
            remindersContainer.innerHTML = '';
        }

        container.innerHTML = filteredPlans.map(plan => `
            <div class="care-plan-card">
                <div class="care-plan-info">
                    <div class="care-plan-type-badge ${plan.type}">${CARE_PLAN_TYPES[plan.type]}</div>
                    <div class="care-plan-name">${plan.name}</div>
                    <div class="care-plan-date">
                        ${plan.frequency === 'once' ? '日期：' : '周期：'} 
                        ${plan.frequency === 'once' ? formatDateDisplay(plan.startDate) : CARE_PLAN_TYPES[plan.type] + ' · ' + getFrequencyLabel(plan.frequency)}
                        ${plan.notes ? ' · ' + plan.notes : ''}
                    </div>
                </div>
                <div class="care-plan-status">
                    <span class="status-badge ${plan.status}">
                        ${plan.status === 'completed' ? '已完成' : plan.status === 'overdue' ? '已过期' : '进行中'}
                    </span>
                    ${plan.status !== 'completed' ? `<button class="btn btn-success" onclick="app.toggleCarePlanStatus('${plan.id}')">完成</button>` : ''}
                    <button class="action-btn" onclick="app.editCarePlan('${plan.id}')" title="编辑">&#9998;</button>
                    <button class="action-btn delete" onclick="app.deleteCarePlan('${plan.id}')" title="删除">&#128465;</button>
                </div>
            </div>
        `).join('');
    }

    function getFrequencyLabel(freq) {
        const labels = {
            'once': '一次性',
            'daily': '每天',
            'weekly': '每周',
            'monthly': '每月',
            'quarterly': '每季度',
            'yearly': '每年'
        };
        return labels[freq] || freq;
    }

    function editCarePlan(planId) {
        openCarePlanModal(planId);
    }

    // Health Records Module
    function openHealthRecordModal(recordId = null) {
        if (!appState.currentPetId) {
            showToast('请先选择或添加一只宠物', 'warning');
            return;
        }

        const modal = document.getElementById('health-record-modal');
        const form = document.getElementById('health-record-form');
        form.reset();
        document.getElementById('health-record-id').value = '';
        document.getElementById('record-date').value = formatDate(new Date());
        document.getElementById('medical-fields').style.display = 'block';
        document.getElementById('health-data-fields').style.display = 'none';

        if (recordId) {
            const record = appState.healthRecords.find(r => r.id === recordId);
            if (record) {
                document.getElementById('health-record-id').value = record.id;
                document.getElementById('health-record-type').value = record.type;
                
                if (record.type === 'medical') {
                    document.getElementById('medical-fields').style.display = 'block';
                    document.getElementById('health-data-fields').style.display = 'none';
                    document.getElementById('hospital-name').value = record.hospitalName || '';
                    document.getElementById('doctor-name').value = record.doctorName || '';
                    document.getElementById('diagnosis').value = record.diagnosis || '';
                    document.getElementById('medication-plan').value = record.medicationPlan || '';
                    document.getElementById('follow-up-date').value = record.followUpDate || '';
                    document.getElementById('record-notes').value = record.notes || '';
                } else {
                    document.getElementById('medical-fields').style.display = 'none';
                    document.getElementById('health-data-fields').style.display = 'block';
                    document.getElementById('record-date').value = record.recordDate || '';
                    document.getElementById('weight-record').value = record.weight || '';
                    document.getElementById('temperature').value = record.temperature || '';
                    document.getElementById('appetite').value = record.appetite || '';
                    document.getElementById('health-notes').value = record.notes || '';
                }
            }
        }

        modal.classList.add('show');
    }

    function saveHealthRecord(e) {
        e.preventDefault();
        
        const type = document.getElementById('health-record-type').value;
        const recordData = {
            id: document.getElementById('health-record-id').value,
            petId: appState.currentPetId,
            type: type
        };

        if (type === 'medical') {
            recordData.hospitalName = document.getElementById('hospital-name').value;
            recordData.doctorName = document.getElementById('doctor-name').value;
            recordData.diagnosis = document.getElementById('diagnosis').value;
            recordData.medicationPlan = document.getElementById('medication-plan').value;
            recordData.followUpDate = document.getElementById('follow-up-date').value;
            recordData.notes = document.getElementById('record-notes').value;
            recordData.recordDate = new Date().toISOString().split('T')[0];
        } else {
            recordData.recordDate = document.getElementById('record-date').value;
            recordData.weight = document.getElementById('weight-record').value ? parseFloat(document.getElementById('weight-record').value) : null;
            recordData.temperature = document.getElementById('temperature').value ? parseFloat(document.getElementById('temperature').value) : null;
            recordData.appetite = document.getElementById('appetite').value || null;
            recordData.notes = document.getElementById('health-notes').value;
        }

        if (recordData.id) {
            const index = appState.healthRecords.findIndex(r => r.id === recordData.id);
            if (index !== -1) {
                appState.healthRecords[index] = { ...appState.healthRecords[index], ...recordData };
            }
            showToast('健康记录已更新');
        } else {
            recordData.id = generateId();
            recordData.createdAt = new Date().toISOString();
            appState.healthRecords.push(recordData);
            showToast('健康记录添加成功');
        }

        saveData();
        renderHealthRecords();
        document.getElementById('health-record-modal').classList.remove('show');
    }

    function deleteHealthRecord(recordId) {
        if (confirm('确定要删除该健康记录吗？')) {
            appState.healthRecords = appState.healthRecords.filter(r => r.id !== recordId);
            saveData();
            renderHealthRecords();
            showToast('健康记录已删除', 'warning');
        }
    }

    function renderHealthRecords() {
        const records = appState.healthRecords.filter(r => r.petId === appState.currentPetId);
        const medicalRecords = records.filter(r => r.type === 'medical');
        const healthDataRecords = records.filter(r => r.type === 'health-data');

        renderMedicalRecords(medicalRecords);
        renderHealthData(healthDataRecords);
        renderTimeline(records);
    }

    function renderMedicalRecords(records) {
        const container = document.getElementById('medical-records');

        if (records.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128204;</div>
                    <h3>暂无就医记录</h3>
                    <p>点击上方"添加记录"创建就医记录</p>
                </div>
            `;
            return;
        }

        records.sort((a, b) => new Date(b.recordDate) - new Date(a.recordDate));

        container.innerHTML = records.map(record => `
            <div class="health-record-item">
                <div class="record-header">
                    <h4>${formatDateDisplay(record.recordDate)}</h4>
                    <div>
                        <button class="action-btn" onclick="app.editHealthRecord('${record.id}')" title="编辑">&#9998;</button>
                        <button class="action-btn delete" onclick="app.deleteHealthRecord('${record.id}')" title="删除">&#128465;</button>
                    </div>
                </div>
                <div class="record-details">
                    ${record.hospitalName ? `<div class="record-field"><label>就诊医院</label><span>${record.hospitalName}</span></div>` : ''}
                    ${record.doctorName ? `<div class="record-field"><label>主治医生</label><span>${record.doctorName}</span></div>` : ''}
                    ${record.diagnosis ? `<div class="record-field"><label>诊断结果</label><span>${record.diagnosis}</span></div>` : ''}
                    ${record.medicationPlan ? `<div class="record-field"><label>用药方案</label><span>${record.medicationPlan}</span></div>` : ''}
                    ${record.followUpDate ? `<div class="record-field"><label>复查日期</label><span>${formatDateDisplay(record.followUpDate)}</span></div>` : ''}
                    ${record.notes ? `<div class="record-field"><label>备注</label><span>${record.notes}</span></div>` : ''}
                </div>
            </div>
        `).join('');
    }

    function renderHealthData(records) {
        const container = document.getElementById('health-data');

        if (records.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128200;</div>
                    <h3>暂无健康数据</h3>
                    <p>点击上方"添加记录"记录健康数据</p>
                </div>
            `;
            return;
        }

        records.sort((a, b) => new Date(b.recordDate) - new Date(a.recordDate));

        container.innerHTML = records.map(record => `
            <div class="health-record-item">
                <div class="record-header">
                    <h4>${formatDateDisplay(record.recordDate)}</h4>
                    <div>
                        <button class="action-btn" onclick="app.editHealthRecord('${record.id}')" title="编辑">&#9998;</button>
                        <button class="action-btn delete" onclick="app.deleteHealthRecord('${record.id}')" title="删除">&#128465;</button>
                    </div>
                </div>
                <div class="record-details">
                    ${record.weight ? `<div class="record-field"><label>体重</label><span>${record.weight} kg</span></div>` : ''}
                    ${record.temperature ? `<div class="record-field"><label>体温</label><span>${record.temperature} °C</span></div>` : ''}
                    ${record.appetite ? `<div class="record-field"><label>食欲</label><span>${APPETITE_LABELS[record.appetite] || record.appetite}</span></div>` : ''}
                    ${record.notes ? `<div class="record-field"><label>备注</label><span>${record.notes}</span></div>` : ''}
                </div>
            </div>
        `).join('');
    }

    function renderTimeline(records) {
        const container = document.getElementById('timeline-content');

        if (records.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128197;</div>
                    <h3>暂无时间轴记录</h3>
                    <p>添加健康记录后自动生成时间轴</p>
                </div>
            `;
            return;
        }

        records.sort((a, b) => new Date(b.recordDate || b.createdAt) - new Date(a.recordDate || a.createdAt));

        container.innerHTML = `
            <div class="timeline">
                ${records.map(record => `
                    <div class="timeline-item">
                        <div class="timeline-date">${formatDateDisplay(record.recordDate)}</div>
                        <div class="timeline-title">${record.type === 'medical' ? '就医记录' : '健康数据'}</div>
                        <div class="timeline-content">
                            ${record.type === 'medical' ? `
                                ${record.hospitalName ? `<p><strong>医院：</strong>${record.hospitalName}</p>` : ''}
                                ${record.diagnosis ? `<p><strong>诊断：</strong>${record.diagnosis}</p>` : ''}
                                ${record.medicationPlan ? `<p><strong>用药：</strong>${record.medicationPlan}</p>` : ''}
                            ` : `
                                ${record.weight ? `<p><strong>体重：</strong>${record.weight} kg</p>` : ''}
                                ${record.temperature ? `<p><strong>体温：</strong>${record.temperature} °C</p>` : ''}
                                ${record.appetite ? `<p><strong>食欲：</strong>${APPETITE_LABELS[record.appetite]}</p>` : ''}
                            `}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function editHealthRecord(recordId) {
        openHealthRecordModal(recordId);
    }

    // Supplies Module
    function openSupplyModal(supplyId = null) {
        if (!appState.currentPetId) {
            showToast('请先选择或添加一只宠物', 'warning');
            return;
        }

        const modal = document.getElementById('supply-modal');
        const form = document.getElementById('supply-form');
        form.reset();
        document.getElementById('supply-id').value = '';
        document.getElementById('purchase-date').value = formatDate(new Date());
        document.getElementById('supply-min-quantity').value = '1';
        document.getElementById('supply-unit').value = '个';

        if (supplyId) {
            const supply = appState.supplies.find(s => s.id === supplyId);
            if (supply) {
                document.getElementById('supply-id').value = supply.id;
                document.getElementById('supply-name').value = supply.name;
                document.getElementById('supply-category').value = supply.category;
                document.getElementById('supply-quantity').value = supply.quantity;
                document.getElementById('supply-min-quantity').value = supply.minQuantity;
                document.getElementById('supply-unit').value = supply.unit;
                document.getElementById('purchase-date').value = supply.purchaseDate;
                document.getElementById('expiry-date').value = supply.expiryDate || '';
                document.getElementById('supply-notes').value = supply.notes || '';
            }
        }

        modal.classList.add('show');
    }

    function saveSupply(e) {
        e.preventDefault();
        
        const supplyData = {
            id: document.getElementById('supply-id').value,
            petId: appState.currentPetId,
            name: document.getElementById('supply-name').value,
            category: document.getElementById('supply-category').value,
            quantity: parseInt(document.getElementById('supply-quantity').value),
            minQuantity: parseInt(document.getElementById('supply-min-quantity').value),
            unit: document.getElementById('supply-unit').value,
            purchaseDate: document.getElementById('purchase-date').value,
            expiryDate: document.getElementById('expiry-date').value,
            notes: document.getElementById('supply-notes').value
        };

        if (supplyData.id) {
            const index = appState.supplies.findIndex(s => s.id === supplyData.id);
            if (index !== -1) {
                appState.supplies[index] = { ...appState.supplies[index], ...supplyData };
            }
            showToast('用品信息已更新');
        } else {
            supplyData.id = generateId();
            supplyData.createdAt = new Date().toISOString();
            appState.supplies.push(supplyData);
            showToast('用品添加成功');
        }

        saveData();
        renderSupplies();
        document.getElementById('supply-modal').classList.remove('show');
    }

    function deleteSupply(supplyId) {
        if (confirm('确定要删除该用品吗？')) {
            appState.supplies = appState.supplies.filter(s => s.id !== supplyId);
            saveData();
            renderSupplies();
            showToast('用品已删除', 'warning');
        }
    }

    function getSupplyStatus(supply) {
        if (supply.quantity <= 0) return 'out';
        if (supply.quantity <= supply.minQuantity) return 'low';
        return 'normal';
    }

    function getExpiryStatus(supply) {
        if (!supply.expiryDate) return 'normal';
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const expiry = new Date(supply.expiryDate);
        
        const daysUntil = Math.floor((expiry - today) / (1000 * 60 * 60 * 24));
        
        if (daysUntil < 0) return 'expired';
        if (daysUntil <= 30) return 'expiring';
        return 'normal';
    }

    function renderSupplies() {
        const supplies = appState.supplies.filter(s => s.petId === appState.currentPetId);
        const container = document.getElementById('supplies-container');
        const alertsContainer = document.getElementById('supply-alerts');
        
        const categoryFilter = document.getElementById('supply-category-filter').value;
        const statusFilter = document.getElementById('supply-status-filter').value;

        let filteredSupplies = supplies;
        if (categoryFilter !== 'all') {
            filteredSupplies = filteredSupplies.filter(s => s.category === categoryFilter);
        }

        if (statusFilter !== 'all') {
            if (statusFilter === 'expiring') {
                filteredSupplies = filteredSupplies.filter(s => getExpiryStatus(s) === 'expiring' || getExpiryStatus(s) === 'expired');
            } else if (statusFilter === 'low-stock') {
                filteredSupplies = filteredSupplies.filter(s => getSupplyStatus(s) === 'low' || getSupplyStatus(s) === 'out');
            }
        }

        const alerts = supplies.filter(s => {
            const stockStatus = getSupplyStatus(s);
            const expiryStatus = getExpiryStatus(s);
            return stockStatus === 'out' || stockStatus === 'low' || expiryStatus === 'expired' || expiryStatus === 'expiring';
        });

        if (alerts.length > 0) {
            alertsContainer.innerHTML = alerts.map(supply => {
                const stockStatus = getSupplyStatus(supply);
                const expiryStatus = getExpiryStatus(supply);
                let message = '';
                let type = 'warning';

                if (stockStatus === 'out') {
                    message = `「${supply.name}」已用完，需要补充`;
                    type = 'error';
                } else if (stockStatus === 'low') {
                    message = `「${supply.name}」库存不足（剩余${supply.quantity}${supply.unit}）`;
                }

                if (expiryStatus === 'expired') {
                    message += (message ? '；' : '') + `「${supply.name}」已过期`;
                    type = 'error';
                } else if (expiryStatus === 'expiring') {
                    message += (message ? '；' : '') + `「${supply.name}」即将过期`;
                }

                return `
                    <div class="alert-item ${type === 'error' ? '' : 'warning'}">
                        <span class="alert-icon">${type === 'error' ? '&#9888;' : '&#128203;'}</span>
                        <span class="alert-content">${message}</span>
                    </div>
                `;
            }).join('');
        } else {
            alertsContainer.innerHTML = '';
        }

        if (filteredSupplies.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">&#128230;</div>
                    <h3>暂无用品记录</h3>
                    <p>点击上方"添加用品"管理宠物用品</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredSupplies.map(supply => {
            const stockStatus = getSupplyStatus(supply);
            const expiryStatus = getExpiryStatus(supply);
            const stockLabels = { normal: '正常', low: '库存不足', out: '已用完' };
            const expiryLabels = { normal: '正常', expiring: '即将过期', expired: '已过期' };

            return `
                <div class="supply-card">
                    <div class="supply-info">
                        <div class="supply-name">${supply.name}</div>
                        <div class="supply-details">
                            <span>分类：${SUPPLY_CATEGORIES[supply.category]}</span>
                            <span>数量：${supply.quantity}${supply.unit}</span>
                            <span>购买日期：${formatDateDisplay(supply.purchaseDate)}</span>
                            ${supply.expiryDate ? `<span>保质期：${formatDateDisplay(supply.expiryDate)}</span>` : ''}
                            ${supply.notes ? `<span>备注：${supply.notes}</span>` : ''}
                        </div>
                    </div>
                    <div class="supply-status">
                        <span class="quantity-badge ${stockStatus}">${stockLabels[stockStatus]}</span>
                        ${supply.expiryDate ? `<span class="expiry-badge ${expiryStatus}">${expiryLabels[expiryStatus]}</span>` : ''}
                        <button class="action-btn" onclick="app.editSupply('${supply.id}')" title="编辑">&#9998;</button>
                        <button class="action-btn delete" onclick="app.deleteSupply('${supply.id}')" title="删除">&#128465;</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function editSupply(supplyId) {
        openSupplyModal(supplyId);
    }

    // Guide Module
    function openGuideModal(category) {
        const modal = document.getElementById('guide-modal');
        const titleEl = document.getElementById('guide-modal-title');
        const bodyEl = document.getElementById('guide-modal-body');

        const guide = GUIDE_DATA[category];
        if (guide) {
            titleEl.textContent = guide.title;
            bodyEl.innerHTML = guide.content;
        }

        modal.classList.add('show');
    }

    // Reminders Check
    function checkReminders() {
        if (!appState.currentPetId) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const carePlans = appState.carePlans.filter(p => p.petId === appState.currentPetId && !p.completed);
        const upcomingPlans = carePlans.filter(plan => {
            const dueDate = new Date(getNextDueDate(plan));
            const daysUntil = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
            return daysUntil <= 3 && daysUntil >= 0;
        });

        const overduePlans = carePlans.filter(plan => {
            if (plan.frequency === 'once') {
                return new Date(plan.startDate) < today;
            }
            return false;
        });

        const alerts = [];
        
        overduePlans.forEach(plan => {
            alerts.push({ type: 'error', message: `养护计划「${CARE_PLAN_TYPES[plan.type]} - ${plan.name}」已过期，请尽快完成` });
        });

        upcomingPlans.forEach(plan => {
            const dueDate = new Date(getNextDueDate(plan));
            const daysUntil = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
            if (daysUntil === 0) {
                alerts.push({ type: 'warning', message: `养护计划「${CARE_PLAN_TYPES[plan.type]} - ${plan.name}」今天到期` });
            } else {
                alerts.push({ type: 'warning', message: `养护计划「${CARE_PLAN_TYPES[plan.type]} - ${plan.name}」将在${daysUntil}天后到期` });
            }
        });

        const supplies = appState.supplies.filter(s => s.petId === appState.currentPetId);
        supplies.forEach(supply => {
            const stockStatus = getSupplyStatus(supply);
            const expiryStatus = getExpiryStatus(supply);

            if (stockStatus === 'out') {
                alerts.push({ type: 'error', message: `用品「${supply.name}」已用完` });
            } else if (stockStatus === 'low') {
                alerts.push({ type: 'warning', message: `用品「${supply.name}」库存不足` });
            }

            if (expiryStatus === 'expired') {
                alerts.push({ type: 'error', message: `用品「${supply.name}」已过期` });
            } else if (expiryStatus === 'expiring') {
                alerts.push({ type: 'warning', message: `用品「${supply.name}」即将过期` });
            }
        });

        if (alerts.length > 0) {
            setTimeout(() => {
                alerts.forEach((alert, index) => {
                    setTimeout(() => showToast(alert.message, alert.type === 'error' ? 'error' : 'warning'), index * 1000);
                });
            }, 500);
        }
    }

    // Public API
    window.app = {
        selectPet,
        editPet,
        deletePet,
        editCarePlan,
        deleteCarePlan,
        toggleCarePlanStatus,
        editHealthRecord,
        deleteHealthRecord,
        editSupply,
        deleteSupply
    };

    // Initialize app when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
