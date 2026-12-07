const SERVICES = [
  {
    id: 'sign', name: '电子签', cats: ['交易凭证'], icon: 'pen', hot: true, n: 13,
    desc: '合同上传、发起签署、审核撤销到归档的全流程能力。',
    href: '/电子签/使用说明.html',
    apis: ['创建电子签订单', '创建签署流程', '获取签署链接']
  },
  {
    id: 'ai', name: 'AI 模型', cats: ['电商基础'], icon: 'spark', hot: true, n: 9,
    desc: 'DeepSeek、GLM 等模型对话，含向量转换与内容生成。',
    href: '/AI模型/使用说明.html',
    apis: ['模型对话', '通用对话', '向量转换']
  },
  {
    id: 'sms', name: '短信服务', cats: ['电商基础'], icon: 'chat', hot: true, n: 6,
    desc: '验证码与通知短信，支持批量发送、模板与记录查询。',
    href: '/短信服务/使用说明.html',
    apis: ['发送短信', '批量发送短信', '获取短信模板']
  },
  {
    id: 'waybill', name: '面单打印', cats: ['物流履约'], icon: 'print', n: 5,
    desc: '电子面单打印、复打，以及模板与物流公司列表。',
    href: '/面单打印/使用说明.html',
    apis: ['打印电子面单', '电子面单复打', '获取面单模板列表']
  },
  {
    id: 'express', name: '物流查询', cats: ['物流履约'], icon: 'truck', n: 2,
    desc: '快递轨迹实时查询，附带历史查询记录。',
    href: '/物流查询/使用说明.html',
    apis: ['查询物流', '查询记录']
  },
  {
    id: 'ship', name: '商家寄件', cats: ['物流履约'], icon: 'box', n: 6,
    desc: '下单寄件、运费报价、快递公司选择与订单回调。',
    href: '/商家寄件/使用说明.html',
    apis: ['创建商家寄件订单', '查询价格', '取消寄件']
  },
  {
    id: 'invoice', name: '发票开具', cats: ['交易凭证'], icon: 'invoice', n: 13,
    desc: '开票、红冲、详情下载、邮箱推送与人脸识别。',
    href: '/发票开具/使用说明.html',
    apis: ['发票开具', '申请红字发票', '下载发票']
  },
  {
    id: 'collect', name: '商品采集', cats: ['电商基础'], icon: 'download', n: 2,
    desc: '主流电商平台商品详情采集与采集记录。',
    href: '/商品采集/使用说明.html',
    apis: ['商品采集', '采集记录']
  },
  {
    id: 'barcode', name: '条形码服务', cats: ['电商基础'], icon: 'barcode', n: 3,
    desc: '商品条码信息查询与查询记录。',
    href: '/条形码服务/使用说明.html',
    apis: ['条码查询', '查询记录']
  }
]

const CATS = ['全部', '电商基础', '物流履约', '交易凭证']

const ICON = {
  pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M14.5 5.5l4 4"/>',
  spark: '<path d="M12 3.2l1.7 4.9 4.9 1.7-4.9 1.7L12 16.4l-1.7-4.9L5.4 9.8l4.9-1.7z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  chat: '<path d="M4 5.5h16v10H9.5L4 19.5z"/><path d="M8 10h8"/>',
  print: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="6" rx="2"/><path d="M7 15h10v5H7z"/>',
  truck: '<path d="M3 7h9v8H3z"/><path d="M12 10h4.5l3.5 3v2h-8"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>',
  box: '<path d="M12 3.5l8 4.2v8.6l-8 4.2-8-4.2V7.7z"/><path d="M4 7.7l8 4.3 8-4.3M12 12v8.5"/>',
  invoice: '<path d="M6 3.5h9l3.5 3.5v13H6z"/><path d="M14.5 3.5V7H18"/><path d="M9 11h6M9 14.5h4"/>',
  download: '<path d="M12 4v9"/><path d="M8.5 10.5l3.5 3.5 3.5-3.5"/><path d="M5 17.5h14"/>',
  barcode: '<path d="M4 6v12M7 6v12M10.5 6v12M14 6v12M17 6v12M20 6v12"/>'
}

const TREE = [
  {
    title: '快速入门',
    items: [
      { name: 'API 概况', href: '/快速入门/API概况.html' },
      { name: 'APPID 获取', href: '/应用管理/APPID获取.html' },
      { name: '获取授权 TOKEN', href: '/应用管理/获取授权TOKEN.html' }
    ]
  },
  {
    title: '开放接口',
    groups: [
      {
        name: '电子签',
        items: [
          { name: '使用说明', href: '/电子签/使用说明.html' },
          { name: '上传文件', href: '/电子签/API/上传文件.html' },
          { name: '获取转换任务', href: '/电子签/API/获取转换任务.html' },
          { name: '创建电子签订单', href: '/电子签/API/创建电子签订单.html' },
          { name: '创建签署流程', href: '/电子签/API/创建签署流程.html' },
          { name: '审核电子合同', href: '/电子签/API/审核电子合同.html' },
          { name: '取消签署流程', href: '/电子签/API/取消签署流程.html' },
          { name: '添加操作员', href: '/电子签/API/添加操作员.html' },
          { name: '删除操作员', href: '/电子签/API/删除操作员.html' },
          { name: '获取操作员角色列表', href: '/电子签/API/获取操作员角色列表.html' },
          { name: '获取操作员列表', href: '/电子签/API/获取操作员列表.html' },
          { name: '获取文件下载地址', href: '/电子签/API/获取文件下载地址.html' },
          { name: '获取签署链接', href: '/电子签/API/获取签署链接.html' },
          { name: '获取订单信息', href: '/电子签/API/获取订单信息.html' },
          { name: '消息推送', href: '/电子签/API/消息推送.html' }
        ]
      },
      {
        name: 'AI 模型',
        items: [
          { name: '使用说明', href: '/AI模型/使用说明.html' },
          { name: 'AI 接口配置', href: '/AI模型/AI接口配置.html' },
          { name: '开通 AI 会话服务', href: '/AI模型/API/开通AI会话服务.html' },
          { name: '模型对话', href: '/AI模型/API/模型对话.html' },
          { name: '创建或获取 API Key', href: '/AI模型/API/创建或获取API Key.html' },
          { name: '通用对话', href: '/AI模型/API/通用对话.html' },
          { name: 'DeepSeek 对话', href: '/AI模型/API/DeepSeek对话.html' },
          { name: '自然语言转 SQL', href: '/AI模型/API/自然语言转SQL.html' },
          { name: '向量转换', href: '/AI模型/API/向量转换.html' },
          { name: '生成商品信息', href: '/AI模型/API/生成商品信息.html' },
          { name: '生成商品图片', href: '/AI模型/API/生成商品图片.html' }
        ]
      },
      {
        name: '短信服务',
        items: [
          { name: '使用说明', href: '/短信服务/使用说明.html' },
          { name: '发送短信', href: '/短信服务/API/发送短信.html' },
          { name: '批量发送短信', href: '/短信服务/API/批量发送短信.html' },
          { name: '获取短信模板', href: '/短信服务/API/获取短信模板.html' },
          { name: '获取短信账号信息', href: '/短信服务/API/获取短信账号信息.html' },
          { name: '模板申请记录', href: '/短信服务/API/模板申请记录.html' },
          { name: '发送记录', href: '/短信服务/API/发送记录.html' }
        ]
      },
      {
        name: '面单打印',
        items: [
          { name: '使用说明', href: '/面单打印/使用说明.html' },
          { name: '打印电子面单', href: '/面单打印/API/打印电子面单.html' },
          { name: '电子面单复打', href: '/面单打印/API/电子面单复打.html' },
          { name: '获取物流列表', href: '/面单打印/API/获取物流列表.html' },
          { name: '获取面单模板列表', href: '/面单打印/API/获取面单模板列表.html' },
          { name: '电子面单打印记录', href: '/面单打印/API/电子面单打印记录.html' }
        ]
      },
      {
        name: '物流查询',
        items: [
          { name: '使用说明', href: '/物流查询/使用说明.html' },
          { name: '查询物流', href: '/物流查询/API/查询物流.html' },
          { name: '查询记录', href: '/物流查询/API/查询记录.html' }
        ]
      },
      {
        name: '条形码服务',
        items: [
          { name: '使用说明', href: '/条形码服务/使用说明.html' },
          { name: '条码查询', href: '/条形码服务/API/条码查询.html' },
          { name: '查询记录', href: '/条形码服务/API/查询记录.html' },
          { name: '服务信息', href: '/条形码服务/API/服务信息.html' }
        ]
      },
      {
        name: '商品采集',
        items: [
          { name: '使用说明', href: '/商品采集/使用说明.html' },
          { name: '商品采集', href: '/商品采集/API/商品采集.html' },
          { name: '采集记录', href: '/商品采集/API/采集记录.html' }
        ]
      },
      {
        name: '发票开具',
        items: [
          { name: '使用说明', href: '/发票开具/使用说明.html' },
          { name: '开票操作说明', href: '/发票开具/开票操作说明.html' },
          { name: '附件-参数说明', href: '/发票开具/附件-参数说明.html' },
          { name: '获取发票开具 iframe 地址', href: '/发票开具/API/获取发票开具iframe地址.html' },
          { name: '获取商品类目', href: '/发票开具/API/获取商品类目.html' },
          { name: '获取用户常用类目', href: '/发票开具/API/获取用户常用类目.html' },
          { name: '发票登录', href: '/发票开具/API/发票登录.html' },
          { name: '人脸识别', href: '/发票开具/API/人脸识别.html' },
          { name: '人脸识别状态', href: '/发票开具/API/人脸识别状态.html' },
          { name: '发票开具', href: '/发票开具/API/发票开具.html' },
          { name: '查看发票详情', href: '/发票开具/API/查看发票详情.html' },
          { name: '下载发票', href: '/发票开具/API/下载发票.html' },
          { name: 'PDF 邮箱推送', href: '/发票开具/API/PDF邮箱推送.html' },
          { name: '申请红字发票', href: '/发票开具/API/申请红字发票.html' },
          { name: '开具负数发票', href: '/发票开具/API/开具负数发票.html' },
          { name: '开票成功回调', href: '/发票开具/API/开票成功回调.html' }
        ]
      },
      {
        name: '商家寄件',
        items: [
          { name: '使用说明', href: '/商家寄件/使用说明.html' },
          { name: '创建商家寄件订单', href: '/商家寄件/API/创建商家寄件订单.html' },
          { name: '查询价格', href: '/商家寄件/API/查询价格.html' },
          { name: '取消寄件', href: '/商家寄件/API/取消寄件.html' },
          { name: '寄件订单列表', href: '/商家寄件/API/寄件订单列表.html' },
          { name: '获取商家寄件快递公司', href: '/商家寄件/API/获取商家寄件快递公司.html' },
          { name: '订单回调', href: '/商家寄件/API/订单回调.html' }
        ]
      }
    ]
  },
  {
    title: '常见问题',
    items: [
      { name: '返回说明', href: '/常见问题/返回说明.html' },
      { name: '常见错误', href: '/常见问题/常见错误.html' },
      { name: '回调数据解密', href: '/常见问题/回调数据解密.html' }
    ]
  }
]

const SVC_ICON = {
  '电子签': 'pen',
  'AI 模型': 'spark',
  '短信服务': 'chat',
  '面单打印': 'print',
  '物流查询': 'truck',
  '条形码服务': 'barcode',
  '商品采集': 'download',
  '发票开具': 'invoice',
  '商家寄件': 'box'
}

module.exports = { SERVICES, CATS, ICON, TREE, SVC_ICON }
