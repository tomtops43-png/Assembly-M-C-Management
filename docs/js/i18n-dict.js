/**
 * i18n-dict.js — คำแปลข้อความหน้าเว็บ: ไทย → อังกฤษ / จีน (ใช้โดย i18n.js)
 * รูปแบบ: 1 บรรทัด = ไทย<TAB>English<TAB>中文  (ข้อความยาวจับคู่ก่อนข้อความสั้น)
 * เพิ่มคำแปลใหม่: เพิ่มบรรทัดในส่วนใดก็ได้ (ไม่ต้องเรียง)
 */
window.I18N_DICT = (window.I18N_DICT || '') + `
ระบบจะเริ่มนับเวลาอบใหม่ และนำไปผลิตได้อีกครั้งเมื่ออบครบเวลา	The baking timer restarts; it can be used for production again once baking is complete	系统将重新开始计时烘烤，烘烤完成后可再次用于生产
ถ้ากะนี้มีการลงรายชั่วโมงไว้แล้ว จะลงแบบทั้งกะซ้ำไม่ได้	If hourly entries already exist for this shift, a whole-shift entry cannot be added	本班次已有按小时记录，不能再按整班记录
เลือกอาการจากรายการ หรือพิมพ์อาการในช่องด้านล่างแล้วกด	Pick a defect from the list, or type one in the box below and press	从列表中选择不良现象，或在下方输入后按
ทุกชิ้นที่ลงในหน้ากรอกยอด แยกตามอาการที่เลือกตอนลงยอด	All pieces entered on the output page, grouped by the defect chosen at entry	产量录入页面登记的所有件数，按录入时选择的不良现象分类
เครื่องที่ผูกกับเลขชั่วคราวนี้ จะย้ายไปเลขใหม่ทั้งหมด	All machines linked to this temporary number will move to the new number	绑定此临时编号的所有设备将转到新编号
โหลดข้อมูลใหม่ให้แล้ว กรุณาตรวจสอบแล้วบันทึกอีกครั้ง	Data reloaded — please check and save again	已重新加载数据，请检查后再次保存
ปิดงานที่ระบบซ่อมกลางได้ สถานะจะอัปเดตกลับมาที่นี่	Close the job in the central maintenance system; the status will sync back here	可在中央维修系统中关闭工单，状态会同步回来
อาการนี้เป็นค่าตั้งต้นของระบบ ลบจากหน้าเว็บไม่ได้	This defect is a system default and cannot be deleted here	此不良现象为系统默认值，无法在网页上删除
เครื่องที่ไม่มีไฟเบอร์ที่อบครบ จะลงยอดผลิตไม่ได้	Machines without fully baked fiber cannot record output	没有烘烤完成纤维的设备不能录入产量
ส่งเข้าระบบซ่อมกลางไม่สำเร็จ จะลองใหม่อัตโนมัติ	Failed to send to the central maintenance system — will retry automatically	发送到中央维修系统失败，将自动重试
แต่ละเครื่องต้องลงยอดชุดที่เบิกก่อนให้เสร็จก่อน	Each machine must first record output for the earlier issued batch	每台设备须先完成之前领用批次的产量录入
จะเปิดหลังได้ตัวอย่างหน้าจอของเครื่องในไลน์นี้	Will be enabled once we have a sample screen from this line's machines	获得本线设备的屏幕样本后开放
ใบแจ้งซ่อมจะถูกส่งเข้าระบบซ่อมกลางให้อัตโนมัติ	Repair tickets are sent to the central maintenance system automatically	维修单将自动发送到中央维修系统
แจ้งหัวหน้าให้ตั้งที่เมนูเครื่องจักรก่อนลงยอด	Ask a supervisor to set it in the Machines menu before recording output	请主管先在设备菜单中设置后再录入产量
ค่าเริ่มต้นตอนบันทึก และใช้ติ๊กในใบนำส่งขยะ	Default when saving; also ticked on the waste delivery form	保存时的默认值，也用于废弃物移交单勾选
จากหน้าคัดแยก จะเข้าคิวด้านล่างให้อัตโนมัติ	From the Sorting page — added to the queue below automatically	来自分拣页面，将自动加入下方队列
เลือกวันจากกราฟเพื่อดูรายละเอียดของวันนั้น	Select a day on the chart to see its details	在图表中选择日期查看当天详情
ข้อมูลจะยังไม่ถูกบันทึกจนกว่าเน็ตจะกลับมา	Data will not be saved until the connection is back	网络恢复前数据不会被保存
ข้อมูลดึงจากรายการทิ้งขยะของเดือนที่เลือก	Data comes from the waste disposal records of the selected month	数据来自所选月份的废弃物处理记录
คลิกจุดเริ่ม แล้วคลิกจุดสิ้นสุดของคาบแรก	Click the start point, then the end point of the first cycle	点击起点，再点击第一个周期的终点
จำนวนรอแยกส่วนต้องเป็นจำนวนเต็ม ไม่ติดลบ	Awaiting-disassembly qty must be a non-negative whole number	待拆解数量须为非负整数
การกรอกอัตโนมัติจะทำหลังได้ตัวอย่างฉลาก	Auto-fill will be added once we have a label sample	获得标签样本后再提供自动填写
จำนวนที่แยกส่วนต้องเป็นจำนวนเต็มมากกว่า	Disassembled qty must be a whole number greater than	拆解数量须为大于以下值的整数
บันทึกยอด ตรวจคุณภาพ แจ้งซ่อม และติดตาม	Record output, check quality, report repairs and track	录入产量、质量检查、报修及跟踪
เครื่องที่ผูกอยู่จะย้ายไปเลขใหม่ทั้งหมด	All linked machines will move to the new number	所有绑定的设备将转到新编号
จำนวนรอแยกส่วนต้องเป็นจำนวนเต็มมากกว่า	Awaiting-disassembly qty must be a whole number greater than	待拆解数量须为大于以下值的整数
ลงเบิกไปก่อน แล้วมาลงยอดเมื่อใช้หมดชุด	Record the issue first, then record output when the batch is used up	先登记领用，整批用完后再录入产量
หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่	Session expired — please log in again	会话已过期，请重新登录
เครื่องนี้มีชุดที่เบิกก่อนยังไม่ลงยอด	This machine has an earlier issued batch without output	此设备有先前领用的批次尚未录入产量
เครื่องนี้ยังไม่มีไฟเบอร์ที่อบครบเวลา	This machine has no fully baked fiber yet	此设备尚无烘烤完成的纤维
ใบนำส่งขยะและวัสดุเหลือใช้ภายในโรงงาน	In-plant waste and scrap delivery form	厂内废弃物及余料移交单
ให้บันทึกรายการใหม่ในช่วงเวลาเดียวกัน	Record a new entry in the same time slot	请在同一时段新增记录
กรุณากรอกจำนวนงานดี หรืองานรอแยกส่วน	Please enter good qty or awaiting-disassembly qty	请输入良品数量或待拆解数量
จำนวนงานดีต้องเป็นจำนวนเต็ม ไม่ติดลบ	Good qty must be a non-negative whole number	良品数量须为非负整数
ยังลงยอดไม่ได้ ให้หัวหน้าตั้งที่เมนู	Cannot record yet — ask a supervisor to set it in the menu	暂不能录入，请主管在菜单中设置
แจ้งหัวหน้าให้ตั้งที่เมนูเครื่องจักร	Ask a supervisor to set it in the Machines menu	请主管在设备菜单中设置
กดบันทึกซ้ำได้ ระบบจะไม่บันทึกเบิ้ล	You can press Save again — no duplicate will be recorded	可再次点击保存，系统不会重复记录
จะแก้ที่หมายเหตุของงานคัดแยกต้นทาง	will be changed on the source sorting job's remark	将修改来源分拣任务的备注
รายการเดียวใส่ได้อย่างใดอย่างหนึ่ง	Each entry can have only one of these	每条记录只能填写其中一项
แก้ไขได้เฉพาะใบที่ยังไม่มีคนรับงาน	Only tickets not yet accepted can be edited	仅可编辑尚未有人接单的单据
ยังไม่ได้กำหนดสินค้าให้เครื่องนี้	No product assigned to this machine yet	尚未为此设备指定产品
ยังไม่ได้ตั้งเครื่องที่ใช้ไฟเบอร์	Fiber machines not configured yet	尚未设置使用纤维的设备
ระบบจะนับจำนวนครั้งและวันที่พบให้	The system counts occurrences and dates found	系统将自动统计发现次数和日期
แก้ไขได้เฉพาะผู้บันทึกหรือหัวหน้า	Only the recorder or a supervisor can edit	仅记录人或主管可编辑
ดูรูปแบบ เช่น เจอเฉพาะต้นสัปดาห์	Look for patterns, e.g. only found early in the week	查看规律，例如仅在周初出现
ถ้าแค่หยุดใช้ชั่วคราว ให้เอาติ๊ก	If only paused temporarily, untick	如仅暂时停用，请取消勾选
มีข้อที่ไม่ผ่าน ต้องระบุหมายเหตุ	Some items failed — a remark is required	有不合格项目，须填写备注
ยกเลิกได้เฉพาะงานที่ยังไม่ถูกดึง	Only jobs not yet pulled can be cancelled	仅可取消尚未被领取的任务
แจ้งใหม่เฉพาะปัญหาที่ยังไม่เคยมี	Only report issues that do not exist yet	仅报告尚未存在的新问题
คลิกวันเริ่ม แล้วคลิกวันสิ้นสุด	Click the start day, then the end day	点击开始日期，再点击结束日期
ทุกยอดที่มาจากงานนั้นย้ายไปด้วย	all quantities from that job move as well	来自该任务的所有数量也会一并转移
บนมือถือแสดงเฉพาะแถวที่มีข้อมูล	On mobile, only rows with data are shown	手机上仅显示有数据的行
ยังส่งเข้าระบบซ่อมกลางไม่สำเร็จ	Not yet sent to the central maintenance system	尚未成功发送到中央维修系统
รายการที่บันทึกไปแล้วไม่เปลี่ยน	Records already saved are not changed	已保存的记录不会改变
แก้ไขได้เฉพาะงานที่ยังไม่ถูกดึง	Only jobs not yet pulled can be edited	仅可编辑尚未被领取的任务
กรุณาเลือกเครื่องจักรอย่างน้อย	Please select at least	请至少选择
ขยะอุตสาหกรรมที่ไม่เป็นอันตราย	Non-hazardous industrial waste	非危险工业废弃物
งานนี้ไม่ได้อยู่ระหว่างแยกส่วน	This job is not being disassembled	此任务不在拆解中
จะถูกลบ และเอาออกจากทุกเครื่อง	will be deleted and removed from all machines	将被删除并从所有设备中移除
ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่	Check your internet connection and try again	请检查网络后重试
ที่กรอกไว้ในหน้านี้จะถูกแทนที่	entered on this page will be replaced	本页已填写的内容将被替换
ระบบออกเลขชั่วคราวให้อัตโนมัติ	A temporary number is issued automatically	系统自动分配临时编号
ลบได้เฉพาะผู้บันทึกหรือหัวหน้า	Only the recorder or a supervisor can delete	仅记录人或主管可删除
ห้ามใช้ผลิต ต้องนำกลับไปอบใหม่	Do not use for production — must be re-baked	禁止用于生产，须重新烘烤
ใช้ไม่หมดม้วนต้องคืนเข้าอบใหม่	A partly used roll must be returned for re-baking	未用完的卷须退回重新烘烤
กรุณากรอกค่าความชื้นที่วัดได้	Please enter the measured moisture	请输入测得的湿度
คลิกช่องในตารางเพื่อแก้ไขก่อน	Click a cell in the table to edit first	请先点击表格中的单元格进行编辑
งานนี้ไม่ได้อยู่ระหว่างคัดแยก	This job is not being sorted	此任务不在分拣中
ช่วงวันที่กว้าง กำลังประมวลผล	Wide date range — processing	日期范围较大，正在处理
ปิดปัญหาได้เฉพาะหัวหน้าขึ้นไป	Only supervisors and above can close issues	仅主管及以上可关闭问题
มีข้อที่ไม่ผ่าน ต้องระบุปัญหา	Some items failed — describe the problem	有不合格项目，须填写问题
รอสักครู่แล้วกดบันทึกอีกครั้ง	Wait a moment and press Save again	请稍候再点击保存
ระบบซ่อมกลางตอบกลับไม่ถูกต้อง	Invalid response from the central maintenance system	中央维修系统响应无效
เข้าสู่ระบบด้วยรหัสพนักงานและ	Log in with employee ID and	使用员工编号和以下信息登录
เครื่องนี้ยังไม่ได้ตั้งสินค้า	No product set for this machine	此设备尚未设置产品
เครื่องนี้ไม่ได้ลงเบิกไฟเบอร์	This machine has no fiber issue record	此设备没有纤维领用记录
เบราว์เซอร์บล็อกหน้าต่างพิมพ์	The browser blocked the print window	浏览器阻止了打印窗口
และถอดออกจากเครื่องที่ผูกอยู่	and removed from linked machines	并从绑定的设备上移除
ไม่มีพนักงานเช็คชื่อในช่วงนี้	No employees checked in during this period	此期间无员工签到
กำหนดส่งต้องไม่ก่อนวันที่แผน	Due date cannot be before the plan date	交期不能早于计划日期
งานซ่อมเสร็จแล้วในช่วงรายงาน	Repairs completed in the report period	报告期内完成的维修
แก้ไขได้เฉพาะใบที่แจ้งวันนี้	Only tickets reported today can be edited	仅可编辑今天报修的单据
กรุณากรอกรหัสและชื่อเครื่อง	Please enter machine ID and name	请输入设备编号和名称
งานที่ยังไม่ปิด ณ วันรายงาน	Jobs still open on the report date	截至报告日仍未关闭的工单
ชั่วโมงทำงานต้องอยู่ระหว่าง	Working hours must be between	工作时间须介于
ตั้งตัวเองเป็นพ้นสภาพไม่ได้	You cannot set yourself as terminated	不能将自己设为离职
ตั้งสินค้าให้เครื่อง และใส่	Set the machine's product and enter	为设备设置产品并填写
บันทึกผลไปแล้ว คืนงานไม่ได้	Result already recorded — the job cannot be returned	已记录结果，无法退回任务
ราคาขายต่อหน่วยของแต่ละรุ่น	Unit selling price of each model	各型号的单位售价
ลบอาการที่เลือกออกจากรายการ	Remove the selected defect from the list	从列表中删除所选不良现象
เพิ่มการตรวจจากปุ่มกะด้านบน	Add a check from the shift buttons above	通过上方班次按钮添加检查
กรอกเป็นจำนวนเต็ม ไม่ติดลบ	Enter a non-negative whole number	请输入非负整数
กรุณากรอกรหัสบนฉลากและรหัส	Please enter the label code and code	请输入标签上的编号和代码
กรุณากรอกรหัสและชื่อสินค้า	Please enter product code and name	请输入产品编号和名称
กรุณารีเฟรชหน้าแล้วลองใหม่	Please refresh the page and try again	请刷新页面后重试
งานรอแยกส่วนจะถูกส่งไปเมนู	Awaiting-disassembly parts will be sent to menu	待拆解件将发送到菜单
งานรอแยกส่วนจะถูกหักออกจาก	Awaiting-disassembly parts will be deducted from	待拆解件将从以下扣除
จริงแล้วค่อยเปลี่ยนที่ปุ่ม	actually, then change it with the button	确认后再用按钮更改
ติ๊กเลือกรายการในตารางก่อน	Tick items in the table first	请先在表格中勾选项目
วัน หรือไม่ใช่รายการของคุณ	days, or it is not your entry	天，或不是您的记录
ออกจากตู้แล้วใช้ได้ไม่เกิน	Usable for no more than this after leaving the oven	出烘箱后可使用不超过
เช่น ชิ้นงานเป็นรอยขีดข่วน	e.g. scratched part	例如：工件有划痕
ไม่มีการแจ้งปัญหาในช่วงนี้	No issues reported in this period	此期间没有问题报告
การลงยอดทั้งกะใช้ได้เฉพาะ	Whole-shift entry is only available for	整班录入仅适用于
คุณไม่มีสิทธิ์เข้าหน้านี้	You do not have access to this page	您无权访问此页面
บันทึกได้เฉพาะจำนวนที่แยก	Only the separated qty can be recorded	仅可记录已拆分的数量
ประเภทของเสียของแต่ละชนิด	Waste category of each type	各种类的废弃物类别
ปัญหาต้องมีการพบอย่างน้อย	An issue needs at least	问题至少需要
ยกเลิกได้เฉพาะงานที่ลงจาก	Only jobs entered from here can be cancelled:	仅可取消从以下录入的任务
ย้ายรายการที่เลือกไปอาการ	Move selected entries to defect	将所选记录移至不良现象
ลากเพื่อย้ายแถบเครื่องมือ	Drag to move the toolbar	拖动以移动工具栏
สำหรับงานที่ปั๊มออกมาแล้ว	For parts already stamped	适用于已冲压的工件
ห้ามนำไปผลิตก่อนอบครบเวลา	Do not use for production before baking is complete	烘烤完成前禁止用于生产
เชื่อมต่ออินเทอร์เน็ตแล้ว	Internet connected	网络已连接
เหล็กระหว่างผนังฉนวนสีแดง	Steel between the red insulation walls	红色绝缘壁之间的钢件
ใช้เมื่อบันทึกผิดเท่านั้น	Use only for wrong entries	仅在记录错误时使用
ไม่มีการแจ้งปัญหาในวันนี้	No issues reported today	今天没有问题报告
กรุณากรอกจำนวนที่แยกส่วน	Please enter the disassembled qty	请输入拆解数量
กรุณาตรวจให้ครบทุกหัวข้อ	Please check every item	请检查所有项目
กรุณาตั้งสินค้าก่อนเลือก	Please set products before selecting	请先设置产品再选择
กรุณาเลือกกระบวนการที่พบ	Please select the process where it was found	请选择发现的工序
ข้อมูลเยอะ กำลังประมวลผล	Large data — processing	数据较多，正在处理
คลิกวันเพื่อดูว่าเจออะไร	Click a day to see what was found	点击日期查看发现了什么
ช่วงก่อนหน้าไม่มียอดผลิต	No output in the previous period	上一期间无产量
ดูข้อมูลจากตารางด้านล่าง	See the table below	请查看下方表格
ต้องเป็นจำนวนเต็มมากกว่า	must be a whole number greater than	须为大于以下值的整数
ที่ยังไม่ปิดใช้สินค้านี้	still open use this product	仍在使用此产品
รหัสพนักงานนี้มีอยู่แล้ว	This employee ID already exists	该员工编号已存在
รอสักครู่ กำลังดึงข้อมูล	Please wait — loading data	请稍候，正在获取数据
รายการนี้กำลังบันทึกอยู่	This entry is being saved	此记录正在保存
เครื่องจักรที่ผลิตสูงสุด	Top machine by output	产量最高的设备
เครื่องนี้ยังไม่ได้เลือก	Not selected for this machine yet	此设备尚未选择
เบิกม้วนจากตู้อบก่อนผลิต	Issue a roll from the oven before production	生产前先从烘箱领用卷料
ไม่มีปัญหาตามเงื่อนไขนี้	No issues match these filters	没有符合条件的问题
กรุณากรอกรหัสพนักงานและ	Please enter employee ID and	请输入员工编号和
กรุณาเลือกประเภทของเสีย	Please select a waste category	请选择废弃物类别
ดึงสถานะจากระบบซ่อมกลาง	Sync status from the central maintenance system	从中央维修系统同步状态
ต้องลงยอดชุดที่เบิกก่อน	Record output for the earlier issued batch first	须先录入之前领用批次的产量
ยังไม่ถึงกะดึกของวันนี้	Today's night shift has not started yet	今天的夜班尚未开始
ยังไม่มีไฟเบอร์ที่อบครบ	No fully baked fiber yet	尚无烘烤完成的纤维
ระบบตอบช้า กรุณาลองใหม่	The system is slow — please try again	系统响应慢，请重试
วันที่พ้นสภาพไม่ถูกต้อง	Invalid termination date	离职日期无效
วันเวลาที่พบอยู่ในอนาคต	The date/time found is in the future	发现时间在未来
สลับช่วงทุกกราฟพร้อมกัน	Switch period on all charts together	同时切换所有图表的周期
ส่งเข้าระบบซ่อมกลางแล้ว	Sent to the central maintenance system	已发送到中央维修系统
หัวหน้ายืนยันการตรวจสอบ	Supervisor confirms the check	主管确认检查
เจ้าหน้าที่ประจำเครื่อง	Machine operator	设备操作员
โหลดข้อมูลพนักงานไม่ได้	Could not load employee data	无法加载员工数据
ไม่มีชนิดขยะในประเภทนี้	No waste types in this category	此类别下没有废弃物种类
ไม่มีสัญญาณอินเทอร์เน็ต	No internet connection	无网络连接
กรุณากรอกจำนวนเป้าหมาย	Please enter the target qty	请输入目标数量
กรุณากรอกน้ำหนักให้ครบ	Please enter all weights	请填写完整重量
น้ำหนักต้องอยู่ระหว่าง	Weight must be between	重量须介于
ประวัติการทำงานยังอยู่	Work history is kept	工作记录仍保留
ม้วนที่ใช้ไม่หมด ให้กด	For a partly used roll, press	未用完的卷请按
ยังไม่บันทึกจนกว่าจะกด	Not saved until you press	点击之前不会保存
ระหว่างนี้ห้ามนำไปผลิต	Do not use for production meanwhile	在此期间禁止用于生产
รายการนี้บันทึกไว้แล้ว	This entry has already been saved	此记录已保存
ลบเส้นทั้งหมดบนกราฟนี้	Delete all lines on this chart	删除此图表上的所有线条
ลากย้ายเส้นหรือจุดปลาย	Drag to move a line or its end point	拖动移动线条或端点
เครื่องจะหายจากทุกหน้า	The machine will disappear from all pages	设备将从所有页面消失
เครื่องนี้ไม่ได้อยู่ใน	This machine is not in	此设备不在
เน็ตมือถือ แล้วลองใหม่	mobile data, then try again	移动网络后重试
เพื่อติ๊กประเภทของเสีย	to tick the waste category	以勾选废弃物类别
เร็วกว่านี้ไม่ต้องโชว์	Faster than this is not shown	快于此不显示
เลือกช่วงวันที่เพื่อดู	Select a date range to view	选择日期范围查看
ใช้ไม่หมดต้องคืนเข้าอบ	If not used up, return it for baking	未用完须退回烘烤
ไฟเบอร์ต้องอบอย่างน้อย	Fiber must be baked for at least	纤维至少须烘烤
ไม่มีสิทธิ์ทำรายการนี้	No permission for this action	无权执行此操作
กดปุ่มเฟืองเพื่อเพิ่ม	Press the gear button to add	点击齿轮按钮添加
กรณีเปลี่ยนรุ่นกลางกะ	When changing model mid-shift	班中换型时
กรุณากรอกจำนวนที่ต้อง	Please enter the required qty	请输入所需数量
กรุณาเพิ่มรูปฉลากก่อน	Please add a label photo first	请先添加标签照片
กรุณาเลือกประเภทปัญหา	Please select an issue type	请选择问题类型
กรุณาเลือกเครื่องจักร	Please select a machine	请选择设备
ของเครื่องเปลี่ยนแล้ว	of the machine has changed	设备的已更改
จะเข้าระบบไม่ได้ทันที	will be unable to log in immediately	将立即无法登录
ต้องเป็นหัวหน้าขึ้นไป	Supervisor or above required	须主管及以上
ทุกชั่วโมง ทุกเครื่อง	Every hour, every machine	每小时、每台设备
บันทึกเครื่องจักรแล้ว	Machine saved	设备已保存
ประวัติการผลิตยังอยู่	Production history is kept	生产记录仍保留
ประเภทปัญหาไม่ถูกต้อง	Invalid issue type	问题类型无效
มาลงยอดเมื่อใช้หมดชุด	record output when the batch is used up	整批用完后再录入产量
ลงในใบเบิกไฟเบอร์แล้ว	Recorded on the fiber issue form	已登记在纤维领用单
อัปเดตจากระบบซ่อมกลาง	Updated from the central maintenance system	已从中央维修系统更新
เลือกอาการที่จะลบก่อน	Select the defect to delete first	请先选择要删除的不良现象
เศษเหลือใช้จากการผลิต	Production scrap	生产余料
เสร็จแล้วในช่วงรายงาน	completed in the report period	报告期内已完成
แสดงพนักงานที่พ้นสภาพ	Show terminated employees	显示离职员工
โหลดไลบรารีกราฟไม่ได้	Could not load the chart library	无法加载图表库
ใบแจ้งซ่อมที่เปิดอยู่	Open repair tickets	未关闭的维修单
ไม่มียอดผลิตในช่วงนี้	No output in this period	此期间无产量
กรุณากรอกชื่อชนิดขยะ	Please enter the waste type name	请输入废弃物种类名称
กรุณากรอกรหัสพนักงาน	Please enter employee ID	请输入员工编号
กรุณากรอกรหัสและชื่อ	Please enter code and name	请输入编号和名称
กรุณากรอกหัวข้อปัญหา	Please enter the issue title	请输入问题标题
กรุณาระบุเลขแท็กม้วน	Please enter the roll tag number	请输入卷料标签号
กรุณาระบุเหตุผลที่ลบ	Please give a reason for deleting	请填写删除原因
กรุณาเข้าสู่ระบบใหม่	Please log in again	请重新登录
กรุณาเลือกรุ่นสินค้า	Please select a product model	请选择产品型号
กรุณาใส่ยอดอย่างน้อย	Please enter at least	请至少输入
ครั้งต่อเครื่องต่อกะ	times per machine per shift	次/台/班
ตามเวลาที่บันทึกจริง	By actual record time	按实际记录时间
ต่อชั่วโมงของแต่ละคน	per hour for each person	每人每小时
ที่เคยแจ้งแล้ว ให้กด	already reported, press	已报告过的，请按
บันทึกใช้หมดม้วนแล้ว	Roll marked as used up	已记录卷料用完
มียอดผลิตแล้ว ให้ใช้	already has output — use	已有产量，请使用
รอเปลี่ยนเป็นเลขจริง	Waiting for the real number	等待更换为正式编号
รายละเอียดการตรวจสอบ	Check details	检查详情
รูปแบบไฟล์ไม่ถูกต้อง	Invalid file format	文件格式无效
ลบรายการที่บันทึกผิด	Delete a wrong entry	删除错误记录
อ่านข้อความจากรูปแรก	Read text from the first image	从第一张图片读取文字
อ้างเลขงานคัดแยกเดิม	References the original sorting job no.	引用原分拣任务编号
เข้าสู่ระบบไม่สำเร็จ	Login failed	登录失败
เฉพาะชุดที่ลงยอดแล้ว	Only batches with output recorded	仅已录入产量的批次
เช่น ลงยอดผิดเครื่อง	e.g. output recorded on the wrong machine	例如：录入到错误设备
เรียงตามลำดับที่เบิก	In issue order	按领用顺序排列
เลือกอาการที่ถูกต้อง	Select the correct defect	选择正确的不良现象
เวลาเข้าอบไม่ถูกต้อง	Invalid baking start time	入烘时间无效
แก้หมายเหตุงานคัดแยก	edit sorting job remarks	修改分拣任务备注
แตะวันที่เพื่อเปิดดู	Tap a date to open	点击日期查看
โครงสร้างค่าแรงต่อคน	Labor cost structure per person	每人人工成本结构
โหลดค่าตั้งต้นไม่ได้	Could not load defaults	无法加载默认设置
ไฟเบอร์ที่เครื่องนี้	Fiber at this machine	此设备上的纤维
ไม่มีข้อมูลในช่วงนี้	No data in this period	此期间无数据
ไม่มีรายการเสร็จแล้ว	No completed items	没有已完成的项目
ไม่อยู่ในสถานะใช้งาน	Not active	不在使用状态
กรุณากรอกรายละเอียด	Please enter details	请输入详情
กรุณาเลือกอาการใหม่	Please select the new defect	请选择新的不良现象
กลุ่มชิ้นส่วนตั้งใน	part groups are set in	零件组设置于
กะนี้มีคนบันทึกแล้ว	This shift has already been recorded	本班次已有人记录
ข้อมูลเปลี่ยนไปแล้ว	The data has changed	数据已更改
คลิกใกล้เส้นเพื่อลบ	Click near a line to delete it	点击线条附近将其删除
ความชื้นต้องไม่เกิน	Moisture must not exceed	湿度不得超过
ค่าแรงรายวัน และค่า	Daily wage and	日工资及
งานที่กรอกยอดไปแล้ว	Jobs with output already entered	已录入产量的任务
จำนวนม้วนไม่ถูกต้อง	Invalid number of rolls	卷数无效
จำนวนเกินที่คงเหลือ	Qty exceeds the remaining balance	数量超过剩余量
ชั่วโมงทำงานรวมเกิน	Total working hours exceed	总工作时间超过
ถึงกะแล้วยังไม่ตรวจ	Shift reached but not yet checked	已到班次但尚未检查
ที่ใช้จริงในไลน์นี้	actually used in this line	本线实际使用的
บันทึกยอดทั้งกะแล้ว	Whole-shift output saved	已保存整班产量
ปัญหานี้ถูกเปิดใหม่	This issue was reopened	此问题已重新打开
ยังไม่มีเครื่องจักร	No machines yet	尚无设备
ยังไม่ได้ตั้งสินค้า	No product set yet	尚未设置产品
ยืนยันบันทึกยอดผลิต	Confirm saving output	确认保存产量
รายการที่ยังไม่ตรวจ	Items not yet checked	尚未检查的项目
รายละเอียดประเภทขยะ	Waste category details	废弃物类别详情
วันที่งานไม่ถูกต้อง	Invalid job date	任务日期无效
วันที่แผนไม่ถูกต้อง	Invalid plan date	计划日期无效
อัปเดตข้อมูลเครื่อง	Update machine data	更新设备数据
อื่น ระบบจะเติมชื่อ	Other — the system will fill in the name	其他，系统将自动填入名称
เจอปัญหานี้อีกครั้ง	Found this issue again	再次发现此问题
เลือกช่วงได้ไม่เกิน	The range can be at most	范围最多为
เลือกได้หลายเครื่อง	Multiple machines can be selected	可选择多台设备
ให้บันทึกรายการใหม่	Record a new entry	请新增记录
ไม่มีม้วนที่เครื่อง	No roll at the machine	设备上没有卷料
ไม่มีใบแจ้งซ่อมค้าง	No open repair tickets	没有未关闭的维修单
กรุณากรอกผลการซ่อม	Please enter the repair result	请输入维修结果
กลุ่มที่รวมกันเป็น	groups combined into	合并为
งานนี้ถูกดึงไปแล้ว	This job has already been pulled	此任务已被领取
จริงตามเอกสาร เช่น	as in the document, e.g.	按文件实际，例如
จะลองใหม่อัตโนมัติ	will retry automatically	将自动重试
จำนวนงานที่ผลิตได้	Quantity produced	生产数量
ช่วงเวลาไม่ถูกต้อง	Invalid time slot	时段无效
ต่อกันไม่ให้หายแวบ	continuously, without flicker	连续显示，不闪烁
ทุกครั้งที่เริ่มกะ	at the start of every shift	每次开班时
บันทึกการวิเคราะห์	Save analysis	保存分析
พนักงานพ้นสภาพแล้ว	Employee has been terminated	员工已离职
มีอาการนี้อยู่แล้ว	This defect already exists	此不良现象已存在
ราคาต่อหน่วยสินค้า	Product unit price	产品单价
รายการให้อัตโนมัติ	entries automatically	自动生成记录
รายละเอียดครั้งนี้	Details of this occurrence	本次详情
ลงทะเบียนงานคัดแยก	Register sorting job	登记分拣任务
ลบแล้วกู้คืนไม่ได้	Cannot be restored after deleting	删除后无法恢复
เครื่องนี้มียอดของ	This machine has output of	此设备有以下产量
เครื่องนี้ยังไม่มี	This machine has no	此设备尚无
เครื่องนี้ลงยอดแบบ	This machine records output as	此设备的录入方式为
เปลี่ยนเลขได้เฉพาะ	Number can only be changed for	仅可更改编号的
เริ่มนับเวลาอบใหม่	Restart baking timer	重新开始烘烤计时
แจ้งหัวหน้าเปลี่ยน	Ask a supervisor to change	请主管更改
และต้องนำไปแยกส่วน	and must be disassembled	且须进行拆解
ใบยอดการใช้ไฟเบอร์	Fiber usage form	纤维使用单
ไม่มีชุดที่รอลงยอด	No batch waiting for output	没有待录入产量的批次
กรุณากรอกชื่อชนิด	Please enter the type name	请输入种类名称
กรุณาระบุหมายเหตุ	Please enter a remark	请填写备注
กรุณาเลือกชนิดขยะ	Please select a waste type	请选择废弃物种类
กรุณาเลือกเครื่อง	Please select a machine	请选择设备
ครั้งเพื่อตั้งค่า	times to configure	次以进行设置
ความชื้นที่วัดได้	Measured moisture	测得湿度
จริง หรือเลือกแบบ	actual, or choose	实际，或选择
ดึงสถานะไม่สำเร็จ	Failed to sync status	同步状态失败
ที่จะได้จากการแยก	to be obtained from disassembly	拆解后可得到的
นำไฟเบอร์ออกไปใช้	Take fiber out for use	取出纤维使用
บันทึกรับวัตถุดิบ	Record raw material receipt	登记原材料入库
ยอดผลิตตามเครื่อง	Output by machine	按设备产量
ยอดผลิตย้ายตามให้	Output moves along	产量随之转移
ยอดผลิตรายชั่วโมง	Hourly output	每小时产量
ยังไม่ถึงช่วงเวลา	Time slot not reached yet	尚未到该时段
ยืนยันลงยอดทั้งกะ	Confirm whole-shift entry	确认整班录入
ระบบบันทึกแยกเป็น	The system records separately as	系统分别记录为
รายเดือนอัตโนมัติ	monthly, automatically	自动按月
รุ่นที่ผลิตสูงสุด	Top model by output	产量最高的型号
ลงงานรอแยกส่วนจาก	Record awaiting disassembly from	从以下登记待拆解
ลงทะเบียนม้วนใหม่	Register new roll	登记新卷料
ลงยอดรวมทั้งกะของ	Record whole-shift total for	录入整班合计：
สินค้านี้ยังไม่มี	This product has no	此产品尚无
ออกที่หน้า จัดการ	issued on the Admin page	在管理页面签发
เครื่องนี้ยังตั้ง	This machine is still set to	此设备仍设置为
เพิ่มได้หลายอาการ	Multiple defects can be added	可添加多个不良现象
เพื่อคลิกดูรายวัน	to click and see daily data	以点击查看每日数据
แตะแถวเพื่อเปิดดู	Tap a row to open	点击行查看
โมดูลนี้อยู่ในเฟส	This module is in phase	此模块处于阶段
ไฟเบอร์ที่เครื่อง	Fiber at machine	设备上的纤维
ไม่พบงานรอแยกส่วน	Awaiting-disassembly job not found	未找到待拆解任务
ไม่มีงานรอแยกส่วน	No parts awaiting disassembly	没有待拆解件
ไม่มีสิทธิ์ยกเลิก	No permission to cancel	无权取消
ไม่รองรับไฟล์ชนิด	Unsupported file type	不支持的文件类型
กรุณากรอกน้ำหนัก	Please enter the weight	请输入重量
กรุณาเลือกรายการ	Please select an item	请选择项目
`;
window.I18N_DICT += `
กรุณาเลือกสาเหตุ	Please select a cause	请选择原因
กรุณาเลือกสินค้า	Please select a product	请选择产品
กลับไปดูทั้งช่วง	Back to the full range	返回查看全部范围
การตั้งค่าสินค้า	Product settings	产品设置
ขวาเพื่อดูทั้งใบ	right to see the whole sheet	向右查看整张单据
ข้อมูลที่ต้องใช้	Required data	所需数据
คัดลอกค่าลงฟอร์ม	Copy values into the form	将数值复制到表单
ชิ้นที่รอแยกส่วน	Pieces awaiting disassembly	待拆解件数
ตัวโหลดอัตโนมัติ	Auto loader	自动上料器
ทศนิยมตำแหน่งที่	decimal place	小数位
ที่แยกส่วนรอบนี้	disassembled this round	本轮已拆解
บันทึกการตั้งค่า	Save settings	保存设置
บันทึกประเภทแล้ว	Type saved	类别已保存
บันทึกสินค้าแล้ว	Product saved	产品已保存
ปัญหาที่คล้ายกัน	Similar issues	类似问题
พิมพ์ออกมาเต็มใบ	Print the full sheet	打印整张
ยังผลิตไม่ครบแผน	Plan not yet reached	尚未完成计划
ยังไม่ตั้งสินค้า	No product set	未设置产品
ยังไม่ระบุประเภท	Type not specified	未指定类别
ยังไม่ได้กรอกยอด	Output not entered	尚未录入产量
ยังไม่ได้ตั้งค่า	Not configured	尚未设置
ยืนยันการตรวจสอบ	Confirm check	确认检查
ยืนยันนำออกไปใช้	Confirm taking out for use	确认取出使用
รหัสยืนยันไม่ตรง	Confirmation code does not match	确认码不匹配
ลงชื่อผู้ตรวจสอบ	Inspector signature	检查人签名
ลบเครื่องจักรนี้	Delete this machine	删除此设备
ลบเฉพาะรายการนี้	Delete only this entry	仅删除此记录
วันที่ไม่ถูกต้อง	Invalid date	日期无效
สถานะเครื่องจักร	Machine status	设备状态
สรุปผลการตรวจสอบ	Check summary	检查结果汇总
สร้างรายงานเมื่อ	Report generated	报告生成于
สัดส่วนผลิตภัณฑ์	Product mix	产品占比
สาเหตุที่แท้จริง	Root cause	根本原因
สิทธิ์การเข้าถึง	Access rights	访问权限
สินค้าที่ผลิตได้	Products it can make	可生产的产品
ส่งเข้ารอแยกส่วน	Send to awaiting disassembly	送往待拆解
หมายเหตุที่ลงไว้	Remark entered	已填写的备注
หัวหน้างานยืนยัน	Supervisor confirmation	主管确认
อยู่นอกตู้อบเกิน	Out of the oven longer than	离开烘箱超过
เปลี่ยนสถานะเป็น	Change status to	状态更改为
เปิดหน้าพิมพ์แทน	Open the print page instead	改为打开打印页面
เพิ่มพนักงานแล้ว	Employee added	已添加员工
เลือกเครื่องจักร	Select machine	选择设备
แก้ไขเครื่องจักร	Edit machine	编辑设备
แตะแถวเพื่อแก้ไข	Tap a row to edit	点击行进行编辑
แถบด้านบนยังวิ่ง	The top bar keeps scrolling	顶部栏继续滚动
แยกกลุ่มชิ้นส่วน	By part group	按零件组
ใช้งานที่เครื่อง	In use at machine	在设备上使用
ไม่ตรงกับเครื่อง	Does not match the machine	与设备不匹配
ไม่พบรหัสพนักงาน	Employee ID not found	未找到员工编号
ไม่พบเครื่องจักร	Machine not found	未找到设备
ไม่มีม้วนในตู้อบ	No rolls in the oven	烘箱内没有卷料
ไม่มีสิทธิ์แก้ไข	No permission to edit	无权编辑
กดจุดแรกแล้วลาก	Press the first point and drag	按住第一个点并拖动
กรุณาระบุเหตุผล	Please give a reason	请填写原因
กรุณาเลือกอาการ	Please select a defect	请选择不良现象
กำลังผลิตสินค้า	Currently producing	正在生产产品
กำลังโหลดข้อมูล	Loading data	正在加载数据
งานซ่อมเปิดอยู่	Open repair jobs	未关闭的维修工单
งานนี้เสร็จแล้ว	This job is complete	此任务已完成
จากการแจ้งปัญหา	from the issue report	来自问题报告
จำนวนครั้งที่พบ	Times found	发现次数
ช่วงที่เกินเป้า	Periods above target	超出目标的时段
ถ้าต้องการเพิ่ม	To add more	如需添加
ที่อยู่ในรายงาน	in the report	报告中的
ที่ได้จากการแยก	obtained from disassembly	拆解得到的
บันทึกการพบแล้ว	Occurrence saved	已记录发现
บันทึกยอดทั้งกะ	Record whole-shift output	录入整班产量
ยอดจากการคัดแยก	Quantities from sorting	来自分拣的数量
ยังอบไม่ครบเวลา	Baking not complete	烘烤尚未完成
ยังไม่มีชนิดขยะ	No waste types yet	尚无废弃物种类
ยังไม่มีเครื่อง	No machines yet	尚无设备
ยังไม่ได้ใส่ยอด	No quantity entered	尚未填写数量
ยืนยันย้ายอาการ	Confirm moving defect	确认转移不良现象
รวมเป็นแถวเดียว	Merge into one row	合并为一行
ลงยอดชุดที่เบิก	Record output for the issued batch	录入领用批次产量
ลบการพบครั้งนี้	Delete this occurrence	删除此次发现
ลบใบแจ้งซ่อมนี้	Delete this repair ticket	删除此维修单
ลองใหม่อีกครั้ง	Try again	请重试
สถานะไม่ถูกต้อง	Invalid status	状态无效
สินค้านี้ไม่ได้	This product is not	此产品不是
สิ่งที่ทำไปแล้ว	Actions taken	已采取的措施
หลังเปลี่ยนล็อต	After lot change	换批后
อธิบายเพิ่มเติม	Further explanation	补充说明
อาการที่เกิดซ้ำ	Recurring defect	重复发生的不良
อ่านข้อความแล้ว	Text read	已读取文字
เครื่องจักร แทน	Machine instead	设备代替
เชื่อมต่อไม่ได้	Cannot connect	无法连接
เช่น รอยขีดข่วน	e.g. scratches	例如：划痕
เปลี่ยนกลับเป็น	Change back to	改回为
เพิ่มได้ที่เมนู	Can be added in menu	可在菜单中添加
เลือกรายการก่อน	Select items first	请先选择项目
เลือกได้มากกว่า	More than this can be selected	可选择多于
เลือกได้ไม่เกิน	Select at most	最多可选
แนบรูปได้สูงสุด	Attach up to	最多可附加图片
แล้วระบบแตกเป็น	and the system splits it into	系统将拆分为
แสดงเฉพาะตัวเลข	showing numbers only	仅显示数字
ไฟเบอร์เกินเวลา	Fiber over time limit	纤维超时
ไม่พบใบแจ้งซ่อม	Repair ticket not found	未找到维修单
กดเพื่อเปลี่ยน	Press to change	点击更改
กระบวนการที่พบ	Process found	发现工序
กรุณากรอกจำนวน	Please enter the quantity	请输入数量
กรุณากรอกอาการ	Please enter the defect	请输入不良现象
กรุณาระบุอาการ	Please specify the defect	请注明不良现象
กรุณาเลือกชนิด	Please select a type	请选择种类
กรุณาเลือกรุ่น	Please select a model	请选择型号
กล่องกำลังโหลด	Loading box	加载框
กะนี้บันทึกโดย	This shift recorded by	本班次记录人
กำลังดำเนินการ	In progress	处理中
ขยายกราฟเต็มจอ	Expand chart to full screen	图表全屏显示
ของเบราว์เซอร์	of the browser	浏览器的
คลิกครั้งเดียว	Click once	单击
ค้างจากวันก่อน	Carried over from previous days	前几天遗留
งานค้างเก่าสุด	Oldest pending job	最早的待处理任务
งานดีจะบวกเข้า	Good parts will be added to	良品将计入
จากหน้ากรอกยอด	from the output entry page	来自产量录入页面
ชั้นหมุนสวนกัน	Layers rotating in opposite directions	反向旋转层
ตามวันที่ทำงาน	By work date	按工作日期
ตามเครื่องจักร	By machine	按设备
ต้องเป็นตัวเลข	Must be a number	须为数字
บันทึกเป้าแล้ว	Target saved	目标已保存
ประกอบสลับด้าน	Assembled reversed	装反
ปัญหาตามสาเหตุ	Issues by cause	按原因分类问题
ปัญหายังไม่ปิด	Issue not closed	问题未关闭
ปิดงานซ่อมแล้ว	Repair job closed	维修工单已关闭
พิมพ์อาการใหม่	Type a new defect	输入新的不良现象
มีการแจ้งปัญหา	Issues reported	有问题报告
ยกมาจากวันก่อน	carried over from previous days	从前几天转入
ยังไม่ถึงกะดึก	Night shift not started yet	夜班尚未开始
ยังไม่มีข้อมูล	No data yet	尚无数据
ยังไม่มีรายการ	No entries yet	尚无记录
ยังไม่มีสินค้า	No products yet	尚无产品
ยังไม่มีหัวข้อ	No check items yet	尚无检查项目
ยังไม่ได้ลงยอด	Output not recorded	尚未录入产量
ยังไม่ได้เลือก	Not selected	尚未选择
รายการต่อครั้ง	entries per time	每次记录数
รายการย้อนหลัง	Past entries	历史记录
รายชื่อตำแหน่ง	Position list	职位列表
ลงงานรอแยกส่วน	Record awaiting disassembly	登记待拆解
ลบเส้นที่เลือก	Delete selected line	删除所选线条
หมายเลขเครื่อง	Machine number	设备编号
อาการยาวเกินไป	Defect name is too long	不良现象名称过长
เกิดข้อผิดพลาด	An error occurred	发生错误
เกินที่คงเหลือ	exceeds the remaining balance	超过剩余量
เข้าระบบไม่ได้	Cannot log in	无法登录
เต็มจออยู่แล้ว	Already full screen	已是全屏
เปลี่ยนเป็นเลข	Change to number	更改为编号
เวลาที่พบปัญหา	Time the issue was found	发现问题的时间
แยกส่วนครบแล้ว	Fully disassembled	已全部拆解
ใช้หมดม้วนแล้ว	Roll used up	卷料已用完
ใส่ยอดที่เหลือ	Enter the remaining qty	填写剩余数量
ไม่พบงานคัดแยก	Sorting job not found	未找到分拣任务
ไม่พบรายการนี้	Entry not found	未找到此记录
ไม่มีงานคัดแยก	No sorting jobs	没有分拣任务
กะเช้า วันที่	Day shift, date	白班，日期
ของเครื่องนี้	of this machine	此设备的
ข้อความของฉัน	My messages	我的消息
ข้อมูลการผลิต	Production data	生产数据
ครบตามแผนแล้ว	Plan reached	已完成计划
ครั้ง หรือแก้	times, or edit	次，或修改
คัดแยกครบแล้ว	Fully sorted	已全部分拣
คืนเข้าอบแล้ว	Returned to the oven	已退回烘烤
ค่าแรงพนักงาน	Employee wages	员工工资
งานนี้ปิดแล้ว	This job is closed	此任务已关闭
จัดการชนิดขยะ	Manage waste types	管理废弃物种类
จำนวนวันที่พบ	Days found	发现天数
จำนวนเป้าหมาย	Target qty	目标数量
ซ่อนป้ายมุมจอ	Hide corner badge	隐藏屏幕角标
ตัวท้ายของเลข	last digits of the number	编号末位
ตามรุ่นสินค้า	By product model	按产品型号
ต้องคืนเข้าอบ	Must be returned to the oven	须退回烘烤
ที่เมนูจัดการ	in the Admin menu	在管理菜单中
นี้มีอยู่แล้ว	already exists	已存在
บัญชีถูกระงับ	Account suspended	账户已停用
บันทึกทิ้งขยะ	Record waste disposal	登记废弃物处理
บันทึกยอดผลิต	Record output	录入产量
ประเภทของเสีย	Waste category	废弃物类别
ผลการตัดสินใจ	Decision	决定结果
ผลิตได้ทั้งกะ	Produced over the whole shift	整班产量
พิมพ์แท็กใหม่	Print new tag	打印新标签
มีชนิดนี้แล้ว	This type already exists	此种类已存在
ยอดแยกตามรุ่น	Output by model	按型号产量
ยังไม่ถึงเวลา	Not time yet	时间未到
ยืนยันพ้นสภาพ	Confirm termination	确认离职
ย้ายอาการแล้ว	Defect moved	已转移不良现象
รอชุดก่อนหน้า	Waiting for the previous batch	等待上一批次
ระงับชั่วคราว	Suspend temporarily	暂时停用
รายการตรวจสอบ	Checklist	检查清单
ลงชื่อพนักงาน	Employee signature	员工签名
ลงเบิกไฟเบอร์	Record fiber issue	登记纤维领用
ลบเครื่องแล้ว	Machine deleted	设备已删除
ลบเส้นทั้งหมด	Delete all lines	删除所有线条
วันที่พบปัญหา	Date found	发现日期
วันที่พ้นสภาพ	Termination date	离职日期
วันไหนเจออะไร	What was found on which day	哪天发现了什么
วางแผนการผลิต	Production planning	生产计划
สงวนไว้สำหรับ	Reserved for	保留用于
สรุปซ่อมบำรุง	Maintenance summary	维修汇总
สาเหตุเกิดจาก	Caused by	原因是
อาจทำให้ยอดตก	may reduce output	可能导致产量下降
เกินที่ควรได้	exceeds the expected qty	超过应得数量
เป็นจำนวนเต็ม	as a whole number	为整数
เมนู วัตถุดิบ	Raw Material menu	原材料菜单
เรียงตามจำนวน	Sort by quantity	按数量排序
เลือกรุ่นก่อน	Select a model first	请先选择型号
เวลาซ่อมเสร็จ	Repair completion time	维修完成时间
เสีย ห้ามเกิน	defective, must not exceed	不良，不得超过
แจ้งปัญหาแล้ว	Issue reported	已报告问题
แจ้งปัญหาใหม่	Report new issue	报告新问题
แตะเพื่อเพิ่ม	Tap to add	点击添加
แถบวิ่งด้านบน	Top scrolling bar	顶部滚动栏
แท็กอบไฟเบอร์	Fiber baking tag	纤维烘烤标签
แนวโน้มรายวัน	Daily trend	每日趋势
ใช้ได้ตั้งแต่	Usable from	可使用自
ให้เครื่องนี้	for this machine	给此设备
ไม่พบปัญหานี้	Issue not found	未找到此问题
ไม่ได้ติดตั้ง	Not installed	未安装
กรุณากรอกเลข	Please enter the number	请输入编号
กรุณาเลือกกะ	Please select a shift	请选择班次
กะที่จะลงยอด	Shift to record	要录入的班次
กำลังแยกส่วน	Disassembling	拆解中
ก่อนนำไปผลิต	before production use	用于生产前
ความเร่งด่วน	Urgency	紧急程度
คิวรอแยกส่วน	Disassembly queue	拆解队列
ค่าแรงรายวัน	Daily wage	日工资
งานซ่อมเสร็จ	Completed repairs	已完成维修
งานรอแยกส่วน	Parts awaiting disassembly	待拆解件
จากบันทึกยอด	from output records	来自产量记录
จากรูปหน้าจอ	from a screenshot	来自屏幕截图
จำนวนที่ต้อง	Required qty	所需数量
ชื่อชนิดใหม่	New type name	新种类名称
ช่วงคาดการณ์	Forecast band	预测区间
ตามกระบวนการ	By process	按工序
ถ้าเป็นปัญหา	If it is an issue	如是问题
ที่ปัญหานั้น	on that issue	在该问题上
ที่ใช้ประกอบ	used in assembly	用于装配的
บริหารต้นทุน	Cost management	成本管理
บันทึกผลแล้ว	Result saved	结果已保存
บันทึกสำเร็จ	Saved successfully	保存成功
ประวัติการพบ	Occurrence history	发现记录
มีข้อผิดปกติ	Has abnormal items	有异常项目
ยอดผลิตกะนี้	Output this shift	本班产量
ยังไม่มีชนิด	No types yet	尚无种类
ยังไม่มีแท็บ	Tab not found yet	尚无此标签页
ยังไม่ได้ปิด	Not closed yet	尚未关闭
ระบบซ่อมกลาง	Central maintenance system	中央维修系统
รายการต้นทุน	Cost items	成本项目
ลงทะเบียนโดย	Registered by	登记人
ลงรายชั่วโมง	Hourly entry	按小时录入
ลบรายการแล้ว	Entry deleted	记录已删除
ลบสินค้าแล้ว	Product deleted	产品已删除
ลบเส้นล่าสุด	Delete last line	删除最后一条线
วันเวลาที่พบ	Date/time found	发现时间
สถานะเครื่อง	Machine status	设备状态
สร้างไว้แล้ว	Already created	已创建
ห้ามนำไปผลิต	Do not use for production	禁止用于生产
อบครบตั้งแต่	Baked since	烘烤完成于
อัปเดตล่าสุด	Last updated	最后更新
เคยปิดไปแล้ว	Previously closed	曾经关闭
เครื่องกลุ่ม	Machine group	设备组
เครื่องที่พบ	Machine found	发现设备
เป็นจำนวนตัว	as a count	为数量
เพิ่มที่เมนู	Add in menu	在菜单中添加
เพิ่มที่แท็บ	Add in tab	在标签页中添加
เพิ่มพนักงาน	Add employee	添加员工
เลือกทั้งหมด	Select all	全选
เลือกเครื่อง	Select machine	选择设备
เลือกให้แล้ว	selected for you	已为您选择
เส้นระดับค่า	Value level line	数值水平线
แก้ไขยอดผลิต	Edit output	编辑产量
แจ้งครั้งแรก	First reported	首次报告
แจ้งซ่อมค้าง	Open repair tickets	未关闭的报修
แจ้งซ่อมแล้ว	Repair reported	已报修
แจ้งซ่อมใหม่	New repair ticket	新报修
แตะโลโก้หน้า	Tap the logo on the	点击页面标志
แนบได้สูงสุด	Attach up to	最多可附加
แยกสีตามรุ่น	colored by model	按型号着色
โหลดตัวสร้าง	Could not load the generator	无法加载生成器
ใส่ทีหลังได้	Can be filled in later	可稍后填写
ให้เสร็จก่อน	to finish first	先完成
ไม่พบข้อความ	No text found	未找到文字
ไม่พบชนิดขยะ	Waste type not found	未找到废弃物种类
ไม่มีข้อความ	No messages	没有消息
ไม่มีงานค้าง	No pending jobs	没有待处理任务
ไม่มีพนักงาน	No employees	没有员工
ไม่มียอดผลิต	No output	无产量
ไม่มีรุ่นที่	No model that	没有符合的型号
ไม่มีเครื่อง	No machines	没有设备
กดค้นหาก่อน	press Search first	请先点击搜索
กดปุ่มเฟือง	Press the gear button	点击齿轮按钮
กรอกข้อความ	Enter text	输入文字
กรอกยอดผลิต	Enter output	录入产量
กล่องยืนยัน	Confirmation box	确认框
กะดึก เริ่ม	Night shift starts	夜班开始
กำลังบันทึก	Saving	保存中
กำลังใช้งาน	In use	使用中
ขยะรีไซเคิล	Recyclable waste	可回收废弃物
ความคืบหน้า	Progress	进度
ค้นหาหัวข้อ	Search items	搜索项目
งานซ่อมค้าง	Open repairs	未完成维修
งานที่พบที่	Parts found at	发现于
งานประจำวัน	Daily tasks	日常任务
จากช่วงก่อน	from the previous period	较上一期间
ชื่อเครื่อง	Machine name	设备名称
ดูเป็นตาราง	View as table	以表格查看
ตรง ๆ ก็ได้	directly is fine	直接填写也可
ตัวหมุนหลัก	Main rotor	主转子
ต่อล้านชิ้น	per million pieces	每百万件
ต้องมากกว่า	must be greater than	须大于
ที่เคยใช้ใน	previously used in	曾用于
บันทึกการพบ	Record occurrence	记录发现
ประวัติแท็ก	Tag history	标签记录
ประเภทปัญหา	Issue type	问题类型
ปัญหาแรกจาก	First issue from	首个问题来自
ผู้ดูแลระบบ	Administrator	系统管理员
ผู้นำส่งขยะ	Waste deliverer	废弃物移交人
ยกเลิกแก้ไข	Cancel edit	取消编辑
ยอดเริ่มต้น	Opening qty	初始数量
ยังไม่ถึงกะ	Shift not reached yet	尚未到班次
ย้ายยอดผลิต	Move output	转移产量
รหัสพนักงาน	Employee ID	员工编号
รหัสเครื่อง	Machine ID	设备编号
ระบบแตกเป็น	The system splits it into	系统拆分为
รับวัตถุดิบ	Receive raw material	原材料入库
รายการปัญหา	Issue list	问题列表
รูปหลังซ่อม	Photo after repair	维修后照片
ลงยอดทั้งกะ	Whole-shift entry	整班录入
ลงยอดไม่ได้	Cannot record output	无法录入产量
ลงเป็นจำนวน	Record as a quantity	按数量录入
ลบรายการนี้	Delete this entry	删除此记录
ลองถ่ายใหม่	Try taking the photo again	请重新拍照
วัดช่วงเวลา	Measure time span	测量时间段
สภาพแวดล้อม	Environment	环境
สรุปแยกรุ่น	Summary by model	按型号汇总
หัวข้อปัญหา	Issue title	问题标题
เก่าสุดก่อน	Oldest first	最早优先
เข้าสู่ระบบ	Log in	登录
เครื่องจักร	Machines	设备
เจออีกครั้ง	Found again	再次发现
เบิกไฟเบอร์	Fiber issue	纤维领用
เปลี่ยนรุ่น	Change model	换型
เปลี่ยนเป็น	Change to	更改为
เป็นพ้นสภาพ	as terminated	为离职
เพื่อยืนยัน	to confirm	以确认
เสร็จวันนี้	Completed today	今日完成
เส้นแนวโน้ม	Trend line	趋势线
แกนกลางเต้น	Center shaft wobbling	中心轴跳动
แก้ไขรายการ	Edit entry	编辑记录
แก้ไขสินค้า	Edit product	编辑产品
แก้ไขไม่ได้	Cannot edit	无法编辑
แยกตามอาการ	By defect	按不良现象
แล้วลองใหม่	then try again	然后重试
ไปจุดที่สอง	to the second point	到第二个点
ไม่พบผู้ใช้	User not found	未找到用户
ไม่พบรายการ	No entries found	未找到记录
ไม่พบรูปภาพ	Image not found	未找到图片
ไม่พบสินค้า	Product not found	未找到产品
ไม่มีข้อมูล	No data	无数据
ไม่สร้างซ้ำ	No duplicates created	不会重复创建
กรอกข้อมูล	Enter data	填写数据
กรุณาเลือก	Please select	请选择
กะการทำงาน	Work shifts	工作班次
กันกระพริบ	Anti-flicker	防闪烁
กำลังค้นหา	Searching	正在搜索
ขนาดไม่ได้	size failed	无法调整大小
ขยะอันตราย	Hazardous waste	危险废弃物
ของรุ่นนี้	of this model	此型号的
ของแต่ละกะ	of each shift	每个班次的
ครั้งเดียว	Once	一次
ควรแก้ก่อน	Should be fixed first	应优先处理
งานทั้งหมด	All jobs	全部任务
จะคำนวณให้	will be calculated	将自动计算
จัดการชนิด	Manage types	管理种类
จัดการระบบ	System administration	系统管理
จำนวนครั้ง	Count	次数
ชื่อสินค้า	Product name	产品名称
ช่วงข้อมูล	Data period	数据期间
ช่วงวันที่	Date range	日期范围
ช่องที่ขาด	Missing slots	缺失项
ช่างรับงาน	Technician accepted	技术员已接单
ตั้งสินค้า	Set product	设置产品
ตามเครื่อง	By machine	按设备
ต้องอบใหม่	Must be re-baked	须重新烘烤
ที่ จัดการ	in Admin	在管理中
ที่ต้องใช้	required	所需的
ที่เครื่อง	at machine	在设备
ทุกเครื่อง	All machines	所有设备
นำออกไปใช้	Take out for use	取出使用
นำไปใช้ที่	Used at	用于
บันทึกเป็น	Save as	保存为
บันทึกเป้า	Save target	保存目标
บันทึกแล้ว	Saved	已保存
ปกติทุกข้อ	All items normal	全部正常
ประจำเดือน	Monthly	每月
ประวัติรับ	Receipt history	入库记录
ปัญหาที่พบ	Issues found	发现的问题
ปิดงานซ่อม	Close repair job	关闭维修工单
ผู้ตรวจสอบ	Inspector	检查人
ยอดผลิตรวม	Total output	总产量
ยังไม่ตรวจ	Not checked	未检查
ยืนยันแล้ว	Confirmed	已确认
รวมทุกรุ่น	All models combined	全部型号合计
รวมรายชื่อ	Total names	名单合计
รหัสบนฉลาก	Label code	标签编号
รหัสสินค้า	Product code	产品编号
รายการ จาก	entries from	条记录，来自
รายการ รวม	entries, total	条记录，合计
รายละเอียด	Details	详情
รายสัปดาห์	Weekly	每周
รุ่นสินค้า	Product model	产品型号
รูปตอนแจ้ง	Photo when reported	报修时照片
รูปหลักฐาน	Evidence photo	证据照片
ลงเบิกแล้ว	Issue recorded	已登记领用
ล่าสุดก่อน	Newest first	最新优先
วันที่ผลิต	Production date	生产日期
วันรับเข้า	Receipt date	入库日期
สรุปวันนี้	Today's summary	今日汇总
สร้างเมื่อ	Created	创建于
สินค้าแล้ว	product(s)	产品
สียิ่งเข้ม	The darker the color	颜色越深
หมวดเมนูใน	menu category in	菜单分类于
อบครบในอีก	Baking done in	烘烤完成还需
ออกจากระบบ	Log out	退出登录
อัปเดตแล้ว	Updated	已更新
อุตสาหกรรม	Industrial	工业
เข้าอบแล้ว	Baking started	已入烘
เครื่องที่	Machine	设备
เช่น ลาออก	e.g. resigned	例如：辞职
เช่น อาการ	e.g. defect	例如：不良现象
เปลี่ยนเลข	Change number	更改编号
เพิ่มอาการ	Add defect	添加不良现象
เลขขึ้นต้น	Number prefix	编号前缀
เลือกอาการ	Select defect	选择不良现象
เลื่อนซ้าย	Scroll left	向左滚动
เวลาเข้าอบ	Baking start time	入烘时间
เส้นคาบซ้ำ	Repeating-cycle lines	周期线
แก้ไขปัญหา	Edit issue	编辑问题
แถบแดงซ้าย	Red bar on the left	左侧红条
และไม่เกิน	and not more than	且不超过
ใช้ผลิตได้	Ready for production	可用于生产
ใช้ร่วมกับ	Shared with	共用
ใช้หมดม้วน	Roll used up	卷料用完
ใช้หมดแล้ว	Used up	已用完
ในที่เดียว	in one place	集中在一处
ใบนำส่งขยะ	Waste delivery form	废弃物移交单
ได้ภายหลัง	later	稍后
ไม่ตอบกลับ	No response	无响应
ไม่ถูกต้อง	Invalid	无效
ไม่พบอาการ	Defect not found	未找到不良现象
ไม่เปลี่ยน	unchanged	不变
กระบวนการ	Process	工序
กรุณากรอก	Please enter	请输入
กำลังซ่อม	Under repair	维修中
กำลังโหลด	Loading	加载中
ความสำคัญ	Priority	重要性
คัดแยกงาน	Sort parts	分拣工件
คืนงานนี้	Return this job	退回此任务
คืนเข้าอบ	Return to oven	退回烘烤
ค้นหาแท็ก	Search tag	搜索标签
งานคัดแยก	Sorting jobs	分拣任务
`;
window.I18N_DICT += `
จากคัดแยก	from sorting	来自分拣
จำนวนชิ้น	Pieces	件数
ซ่อมบำรุง	Maintenance	维修保养
ซ่อมเสร็จ	Repaired	维修完成
ดาวน์โหลด	Download	下载
ติ๊กเลือก	Tick to select	勾选
ต้องเลือก	must be selected	须选择
ถ้าใช่ กด	If so, press	如是，请按
ที่จะผลิต	to produce	要生产的
ที่ใช้ต่อ	used per	每次使用
ทุกสาเหตุ	All causes	所有原因
บันทึกโดย	Recorded by	记录人
ประเภทเลข	Number type	编号类型
ป้ายมุมจอ	Corner badge	屏幕角标
ผลการซ่อม	Repair result	维修结果
ผลิตภัณฑ์	Product	产品
ผู้บันทึก	Recorder	记录人
พบทั้งหมด	Total found	共发现
พิมพ์รหัส	Type the code	输入编号
พิมพ์แท็ก	Print tag	打印标签
ยกเลิกงาน	Cancel job	取消任务
ยอดวันนี้	Today's output	今日产量
ยังไม่ปิด	Not closed	未关闭
ยาวเกินไป	too long	过长
ยืนยันโดย	Confirmed by	确认人
ย้ายอาการ	Move defect	转移不良现象
รวมชุดนี้	Total this batch	本批合计
รวมทั้งกะ	Whole-shift total	整班合计
รวมรอบนี้	Total this round	本轮合计
รอแยกส่วน	Awaiting disassembly	待拆解
ระบุอาการ	Specify defect	注明不良现象
ระหว่างรอ	While waiting	等待中
รายการงาน	Job list	任务列表
รายไตรมาส	Quarterly	每季度
รีเซ็ตซูม	Reset zoom	重置缩放
รูปแบบเลข	Number format	编号格式
ลงทะเบียน	Register	登记
ลบชนิดนี้	Delete this type	删除此种类
ลบเครื่อง	Delete machine	删除设备
วันที่งาน	Job date	任务日期
วันที่แผน	Plan date	计划日期
วันล่าสุด	Latest day	最近日期
วิเคราะห์	Analyze	分析
สินค้าของ	Products of	产品：
หยุดทำงาน	Stopped	停机
หลักหน่วย	Units digit	个位
อบไฟเบอร์	Fiber baking	纤维烘烤
ออกจากตู้	Out of oven	出烘箱
อัตโนมัติ	Automatic	自动
อาการอื่น	Other defects	其他不良
เข้าตู้อบ	Into oven	入烘箱
เพิ่มรุ่น	Add model	添加型号
เพิ่มเติม	More	更多
เลือกรุ่น	Select model	选择型号
เลือกใหม่	Select again	重新选择
เหลือค้าง	Remaining	剩余
แก้ไขแล้ว	Edited	已编辑
แจ้งปัญหา	Report issue	报告问题
แจ้งเมื่อ	Reported at	报告时间
และรายงาน	and reports	及报告
ใช้สำหรับ	Used for	用于
ใช้ได้ถึง	Usable until	可使用至
ใช้ได้อีก	Usable for another	还可使用
ไม่ตรงกับ	does not match	不匹配
ไม่นับยอด	Not counted	不计入产量
ไม่บังคับ	Optional	可选
ไม่พบแท็ก	Tag not found	未找到标签
ไม่สำเร็จ	Failed	失败
กรองรุ่น	Filter model	筛选型号
การแก้ไข	Corrective action	纠正措施
กำลังใช้	In use	使用中
กำหนดส่ง	Due date	交期
ครั้งที่	Occurrence #	第几次
ความชื้น	Moisture	湿度
คิวถัดไป	Next in queue	下一个
จำนวนของ	Quantity of	数量：
จุดที่พบ	Where found	发现位置
ชั่วคราว	Temporary	临时
ชิ้น ใช้	pcs, use	件，使用
ชิ้นส่วน	Parts	零件
ช่วงเวลา	Time slot	时段
ช่างซ่อม	Technician	维修技术员
ซ่อมกลาง	Central maintenance	中央维修
ด้านล่าง	below	下方
ตรวจแล้ว	Checked	已检查
ตามบทบาท	By role	按角色
ตามอาการ	By defect	按不良现象
ติดตามผล	Follow up	跟进
ที่จะได้	to be obtained	将得到
ทุกสถานะ	All statuses	所有状态
บันทึกผล	Record result	记录结果
ปิดเมื่อ	Closed at	关闭时间
ผลิตแล้ว	Produced	已生产
ผู้นำส่ง	Deliverer	移交人
ผ่านเป้า	Target met	达成目标
ยังไม่มี	None yet	尚无
ยังไม่ลง	Not recorded	未录入
ย้อนหลัง	Back	往前
รอรับงาน	Waiting for technician	等待接单
รายเดือน	Monthly	每月
รีไซเคิล	Recycle	回收
รุ่นอื่น	Other models	其他型号
ลบบรรทัด	Delete line	删除行
ลบรายการ	Delete entry	删除记录
ลบสินค้า	Delete product	删除产品
ลบไม่ได้	Cannot delete	无法删除
ล้อเมาส์	Mouse wheel	鼠标滚轮
วัตถุดิบ	Raw material	原材料
วันทำงาน	Work days	工作日
วันที่พบ	Date found	发现日期
หมดสัญญา	Contract ended	合同到期
หมายเหตุ	Remark	备注
หรือกรอก	or enter	或输入
หรือคลิก	or click	或点击
อบรอบที่	Baking round	烘烤轮次
อยู่แล้ว	already	已经
อ่านไฟล์	Read file	读取文件
เกินเป้า	Above target	超过目标
เกินเวลา	Overtime	超时
เดือนนี้	This month	本月
เท่าเดิม	Unchanged	持平
เปิดอยู่	Open	打开中
เพิ่มยอด	Add qty	增加数量
เพิ่มรูป	Add photo	添加图片
เพิ่มแถว	Add row	添加行
เมื่อวาน	Yesterday	昨天
เร่งด่วน	Urgent	紧急
เลขนี้มี	This number already	此编号已
เลิกจ้าง	Dismissed	解雇
เลือกจาก	Select from	从以下选择
เลือกรูป	Choose photo	选择图片
เหลืออีก	Remaining	还剩
แจ้งซ่อม	Report repair	报修
แตะโลโก้	Tap the logo	点击标志
แผนเบิ้ล	Duplicate plan	重复计划
แยกเสร็จ	Disassembly done	拆解完成
ไลน์ผลิต	Production line	生产线
ไลน์ย่อย	Sub-line	子线
กรอกยอด	Enter output	录入产量
กรอกเลข	Enter number	输入编号
กะที่มี	Shifts with	有以下的班次
การอ่าน	Reading	读取
กำลังทำ	In progress	进行中
กำลังอบ	Baking	烘烤中
ของไลน์	of the line	本线的
คงเหลือ	Remaining	剩余
ความถี่	Frequency	频率
คัดแล้ว	Sorted	已分拣
งานค้าง	Pending jobs	待处理任务
จากไฟล์	from file	来自文件
จำนวนกะ	Shift count	班次数
ชนิดขยะ	Waste type	废弃物种类
ชั่วโมง	Hours	小时
ช่องส้ม	Orange cells	橙色单元格
ดูสถิติ	View statistics	查看统计
ตรวจสอบ	Check	检查
ตัวกรอง	Filter	筛选
ตามชนิด	By type	按种类
ตามรุ่น	By model	按型号
ตำแหน่ง	Position	职位
ติดตั้ง	Installed	已安装
ถ่ายรูป	Take photo	拍照
ทั้งหมด	All	全部
ทิ้งขยะ	Waste disposal	废弃物处理
ทุกกราฟ	All charts	所有图表
ทุกรุ่น	All models	所有型号
นี้ และ	this and	此及
น้ำหนัก	Weight	重量
น้ำเงิน	Blue	蓝色
บวกสะสม	Cumulative	累计
ประวัติ	History	记录
ปิดแล้ว	Closed	已关闭
ป้องกัน	Prevention	预防
ผลิตได้	Produced	产量
ผิดปกติ	Abnormal	异常
ผู้ตรวจ	Inspector	检查人
ผู้แจ้ง	Reporter	报告人
พนักงาน	Employees	员工
พ้นสภาพ	Terminated	离职
ยอดผลิต	Output	产量
ยิ่งมาก	the more	越多
ย่อกลับ	Collapse	收起
รอลงยอด	Awaiting output	待录入产量
ระหว่าง	between	之间
รุ่นที่	Model	型号
รูปฉลาก	Label photo	标签照片
ลบอาการ	Delete defect	删除不良现象
ลองถ่าย	Try taking	尝试拍摄
วันเวลา	Date/time	日期时间
วิธีการ	Method	方法
สัปดาห์	Week	周
หัวหน้า	Supervisor	主管
ห้ามใช้	Do not use	禁止使用
ออกแท็ก	Issue tag	签发标签
อันตราย	Hazardous	危险
อ่านรูป	Read image	读取图片
เกินแผน	Above plan	超出计划
เข้างาน	Attendance	出勤
เครื่อง	Machine	设备
เน็ตช้า	Slow connection	网络慢
เปลี่ยน	Change	更改
เมื่อมี	when there is	当有
เลขแท็ก	Tag number	标签号
เวลาปิด	Closed time	关闭时间
แนวโน้ม	Trend	趋势
แยกเป็น	Split into	分为
แยกแล้ว	Disassembled	已拆解
ใกล้ครบ	Almost done	即将完成
ในตู้อบ	In oven	在烘箱中
ไฟเบอร์	Fiber	纤维
ไม่ระบุ	Not specified	未指定
ไม่เกิน	not more than	不超过
กะเช้า	Day shift	白班
การวัด	Measurement	测量
ขอบเขต	Scope	范围
ควรได้	Expected	应得
คัดลอก	Copy	复制
คัดแยก	Sorting	分拣
คัดโดย	Sorted by	分拣人
คืนงาน	Return job	退回任务
ค่าแรง	Labor cost	人工成本
จัดการ	Admin	管理
ดีขึ้น	Better	改善
ดึงงาน	Pull job	领取任务
ตรงกับ	matches	匹配
ตรวจกะ	Shift check	班次检查
ตัวเลข	Numbers	数字
ต้นทุน	Cost	成本
ทั้งกะ	Whole shift	整班
ทุกข้อ	All items	所有项目
บันทึก	Save	保存
ประเภท	Type	类型
ปิดงาน	Close job	关闭任务
ผู้รับ	Receiver	接收人
ผู้ใช้	User	用户
ผ่านไป	elapsed	已过去
พบแล้ว	Found	已发现
มีทั้ง	has both	同时有
ยกเลิก	Cancel	取消
ยืนยัน	Confirm	确认
รอบนี้	This round	本轮
รับงาน	Accept job	接单
รายการ	entries	记录
รายวัน	Daily	每日
รีเฟรช	Refresh	刷新
ลงชื่อ	Sign	签名
ลบแล้ว	Deleted	已删除
ลูกค้า	Customer	客户
ล่าสุด	Latest	最新
วงแหวน	Ring	环
วันที่	Date	日期
วันนี้	Today	今天
วางแผน	Plan	计划
สาเหตุ	Cause	原因
สิทธิ์	Permissions	权限
สินค้า	Product	产品
สีเส้น	Line color	线条颜色
สูงสุด	Highest	最高
ส่งออก	Export	导出
หัวข้อ	Item	项目
อนุญาต	Allow	允许
ออกแทน	issue instead	改为签发
อันดับ	Rank	排名
อื่น ๆ	Others	其他
เข้าอบ	Into oven	入烘
เลื่อน	Scroll	滚动
เหตุผล	Reason	原因
เอาออก	Remove	移除
แนบรูป	Attach photo	附加图片
แนวนอน	Horizontal	水平
แผนคิด	Plan based on	计划按
แยกโดย	Disassembled by	拆解人
ใช้งาน	Active	启用
ใช้แทน	Use instead	改用
ให้ครบ	completely	完整
ให้เอง	automatically	自动
ได้คืน	Recovered	回收
ได้เลข	Got number	获得编号
ไตรมาส	Quarter	季度
ไปเป็น	to	为
ไม่ครบ	Incomplete	不完整
ไม่ได้	not	不能
กลุ่ม	Group	组
กะดึก	Night shift	夜班
ครั้ง	times	次
คำนวณ	Calculate	计算
ค้นหา	Search	搜索
งานดี	Good parts	良品
จำนวน	Quantity	数量
ตามกะ	By shift	按班次
ตาราง	Table	表格
ตู้อบ	Oven	烘箱
ถ้ามี	if any	如有
ทำงาน	Working	工作
ทำได้	Achieved	达成
ที่มา	Source	来源
ที่มี	with	有
ทุกกะ	All shifts	所有班次
บทบาท	Role	角色
ปัญหา	Issue	问题
ผู้ชม	Viewer	查看者
ผู้ลง	Entered by	录入人
พิมพ์	Print	打印
ฟอร์ม	Form	表单
ยังมี	still has	仍有
ยางลบ	Eraser	橡皮擦
ระงับ	Suspend	停用
รายปี	Yearly	每年
ลงงาน	Record job	登记任务
ลงยอด	Record output	录入产量
ลงโดย	Entered by	录入人
ลงได้	Can record	可录入
ลาออก	Resigned	辞职
ลำดับ	No.	序号
วิกฤต	Critical	严重
สถานะ	Status	状态
สถิติ	Statistics	统计
สร้าง	Create	创建
หน่วย	Unit	单位
อบครบ	Baked	烘烤完成
อัตรา	Rate	比率
อาการ	Defect	不良现象
อื่นๆ	Other	其他
เขียว	Green	绿色
เดือน	Month	月
เพิ่ม	Add	添加
เลือก	Select	选择
เสร็จ	Done	完成
เหลือ	Remaining	剩余
แก้ไข	Edit	编辑
แย่ลง	Worse	恶化
โมดูล	Module	模块
ไม่พบ	Not found	未找到
ไม่มี	None	无
ไอคอน	Icon	图标
กรอก	Enter	输入
กลาง	Central	中央
ก่อน	before	之前
ขยาย	Expand	展开
คลิก	Click	点击
ค้าง	Pending	待处理
จริง	Actual	实际
ชนิด	Type	种类
ชิ้น	pcs	件
ชื่อ	Name	名称
ช่วง	Period	期间
ช่อง	Slot	栏位
ช่าง	Technician	技术员
ซ่อม	Repair	维修
ตั้ง	Set	设置
ถ่าย	Take	拍
ทั้ง	All	全部
นาที	min	分钟
ปกติ	Normal	正常
ผลิต	Produce	生产
ฝ่าย	Department	部门
ม่วง	Purple	紫色
ม้วน	Roll	卷
ยกมา	Carried over	转入
ย้าย	Move	转移
รหัส	Code	编号
ระบบ	System	系统
ระบุ	Specify	注明
รุ่น	Model	型号
ว่าง	Empty	空
สรุป	Summary	汇总
สะสม	Cumulative	累计
หน้า	Page	页
หรือ	or	或
หลัก	Main	主要
อื่น	Other	其他
เกิน	exceeds	超过
เข้า	In	进
เช่น	e.g.	例如
เช้า	Day	白班
เดิม	Original	原
เบิก	Issue	领用
เปิด	Open	打开
เป้า	Target	目标
เวลา	Time	时间
เสีย	Defective	不良
แท็ก	Tag	标签
แผนก	Department	部门
แผ่น	Sheet	张
แล้ว	done	已
แสดง	Show	显示
ใหม่	New	新
ไฟล์	File	文件
ไลน์	Line	线
ของ	of	的
ข้อ	items	项
คิว	Queue	队列
คืน	Return	退回
ค่า	Value	值
งาน	Job	任务
จาก	from	来自
ชุด	Batch	批次
ซูม	Zoom	缩放
ซ้ำ	Repeat	重复
ดึก	Night	夜班
ตัว	pcs	个
ตาม	by	按
ต่อ	per	每
ต่ำ	Low	低
ถึง	to	至
ทุก	All	所有
ปิด	Close	关闭
ย่อ	Collapse	收起
รวม	Total	合计
รอบ	Round	轮
ราย	per	按
รูป	Photo	照片
ลาก	Drag	拖动
วัน	days	天
สูง	High	高
ส่ง	Send	发送
ฯลฯ	etc.	等
เลข	No.	编号
แดง	Red	红色
แถว	Row	行
แทน	instead	代替
แผน	Plan	计划
และ	and	和
โดย	by	由
ใช่	Yes	是
ใส่	Enter	填入
ให้	to	给
ได้	can	可以
ไม่	not	不
กก	kg	公斤
กด	Press	按
กะ	Shift	班次
คน	people	人
ชม	hr	小时
ดำ	Black	黑色
ดี	Good	良好
ดู	View	查看
ปี	Year	年
พบ	Found	发现
มี	has	有
รอ	Waiting	等待
ลบ	Delete	删除
ใน	in	在
ใบ	tickets	张
`;
// ---- ค่าจาก Config.gs (ประเภทปัญหา / Daily Check ฯลฯ) ----
window.I18N_DICT += `
ของหมด	Out of stock	缺货
คุณภาพ	Quality	质量
ด่วน	Urgent	紧急
ด่วนมาก	Very urgent	非常紧急
บำรุงรักษา	Preventive maintenance	预防保养
ประจำวัน	Daily	每日
ปรับยอดจากการคัดแยก	Adjusted from sorting	分拣调整
ยอดการใช้ไฟเบอร์	Fiber usage	纤维用量
รอวัตถุดิบ	Waiting for material	等待原材料
วัตถุดิบหมด	Material shortage	原材料缺料
เครื่องหยุด	Machine stopped	设备停机
เครื่องเสีย	Breakdown	设备故障
กล่องต้องไม่มีชิ้นงาน ก่อนเริ่มงาน	The box must be empty before starting work	开工前箱内不得有工件
กล่องเหลือง	Yellow box	黄色箱
การทำงานของเซ็นเซอร์ตรวจจับรางเหล็กทำงานปกติ	The steel-rail detection sensor works normally	钢轨检测传感器工作正常
ก่อนจะเริ่มงานให้เปลี่ยนเป็น	Before starting work, change to	开工前请更换为
ก่อนเริ่มงานและหลังเลิกงาน	Before starting and after finishing work	开工前及下班后
ความปลอดภัยของเครื่องจักร	Machine safety	设备安全
ความปลอดภัยส่วนบุคคล	Personal safety	个人安全
ชำรุด เสียหาย	damaged	损坏
ชิ้นงานตัวสุดท้ายถูกต้องตรงตาม	The last part conforms to	末件符合
ชิ้นงานตัวแรกถูกต้อง ตรงตาม	The first part is correct and conforms to	首件正确，符合
ชิ้นส่วนถูกต้อง ครบถ้วน	Parts are correct and complete	零件正确且齐全
ดูตัวอย่างหมดอายุหรือไม่	check whether the sample has expired	检查样品是否过期
ตรวจสอบเซ็นเซอร์กระบอกสูบ	Check cylinder sensors	检查气缸传感器
ตรวจหมุดย้ำงานให้อยู่ในสภาพพร้อมใช้งาน	Check rivet pins are ready for use	检查铆钉处于可用状态
ตรวจเช็ค	Check	检查
ตรวจเช็คกระบอกลม	Check air cylinders	检查气缸
ตรวจเช็คกระบอกลมทุกตัว อยู่ในสภาพสมบูรณ์ พร้อมใช้งาน	All air cylinders are in good condition and ready for use	所有气缸状态完好，可正常使用
ตรวจเช็คจุกต่อสายลม ว่ามีจุดแตกหรือเสียงดัง	Check air hose fittings for cracks or noise	检查气管接头是否有裂纹或异响
ตรวจเช็คปุ่มกด หยุดฉุกเฉิน	Check the emergency stop button	检查急停按钮
ตรวจเช็คระบบลม	Check the air system	检查气路系统
ตรวจเช็คหน้าจอดิสเพลย์ ไม่โชว์	Check the display does not show	检查显示屏不显示
ตรวจเช็คเสียงผิดปกติรอบเครื่องจักร	Check for abnormal noise around the machine	检查设备周围有无异响
ตัวอย่างงานเสีย	Defect sample	不良样品
ตัวอย่างงานเสียมีการชี้บ่งชัดเจน	Defect samples are clearly identified	不良样品标识清楚
ตามที่ระบุไว้ใน	as specified in	按照以下规定
ถ้ารายการตรวจสอบที่มีเครื่องหมายดอกจัน	If a checklist item marked with an asterisk	如带星号的检查项目
ทดสอบ มี	test — has	测试，有
ทำ	do	做
ทำการหยุดไลน์ และเปลี่ยน	stop the line and change	停线并更换
ทำงานปกติ	works normally	工作正常
ที่กำหนดไว้	specified	规定的
ทุกครั้งที่เริ่ม	every time at the start	每次开始时
ทุกตัว	all	全部
บารอมิเตอร์	Barometer	气压计
ปิด เสถียรและใช้งานได้ปกติ หน้าจอแสดงผลแสดงผลตามปกติ และตัวนับชิ้นงานจะถูกรีเซ็ตเป็นค่าเริ่มต้นหลังเปลี่ยนกะทุกครั้ง	OFF is stable and works normally; the display shows normally and the part counter resets after every shift change	关闭稳定且正常；显示屏显示正常，每次换班后计件器复位
ปุ่มกด เปิด	button ON	按钮开启
ผลการตรวจชิ้นงานตัวแรก	First-part inspection result	首件检查结果
ผลการตรวจสอบชิ้นงานตัวสุดท้าย	Last-part inspection result	末件检查结果
ผลการทดสอบ	Test result	测试结果
ผ่านครบ	all passed	全部通过
พบความผิดปรกติ	abnormality found	发现异常
มีกล่องเหลือง	Yellow box present	有黄色箱
มีการชี้บ่งหมายเลขชิ้นส่วนอย่างชัดเจน	Part numbers are clearly identified	零件编号标识清楚
มีการทดสอบ	Tested	已测试
ยอมรับ	Accept	接受
ยืนยันว่าสายพานไม่ได้รับความเสียหายและเป็นระเบียบเรียบร้อยดี	Confirm the belt is undamaged and tidy	确认皮带无损坏且整齐
ยืนยันว่าเครื่องป้อนไฟเบอร์	Confirm the fiber feeder	确认纤维送料机
รายการตรวจสอบเครื่องจักรประจำวัน	Daily machine checklist	设备日常点检表
รูดูดของหัวแรงดัน เครื่องกรองผงกระดาษ ทำความสะอาดวันละ	Pressure-head suction hole and paper dust filter: clean per day	压力头吸孔及纸粉过滤器：每天清洁
ส ในพื้นที่การทำงาน	S in the work area	工作区域S
ส ในพื้นที่การทำงาน และสถานะตู้อบ	S in the work area and oven status	工作区域S及烘箱状态
สอบเทียบ	Calibration	校准
สอบเทียบว่าหมดอายุ	calibration expired	校准是否过期
สามารถใช้งานได้	usable	可以使用
สีเขียว	Green	绿色
สีแดง	Red	红色
หลังเสร็จสิ้นการผลิต โต๊ะเครื่อง ถังเหล็กแผ่น และชิ้นงานที่หล่นพื้นจะถูกเก็บและทำความสะอาดทุกกะ	After production, the machine table, sheet-steel bin and dropped parts are collected and cleaned every shift	生产结束后，设备台面、钢板桶及掉落工件每班收集并清洁
อยู่ ณ จุดที่ทำงาน	is at the workstation	在工作位置
อยู่ในค่าที่กำหนด	within the specified value	在规定值内
อยู่ในสภาพสมบูรณ์ พร้อมใช้งาน	in good condition and ready for use	状态完好，可正常使用
อยู่ในสภาพสมบูรณ์ พร้อมใช้งาน ไม่แตกชำรุดและต้องคลายออก	in good condition, ready for use, not cracked and must be loosened	状态完好可用，无破损且须松开
อยู่ในสภาพสมบูรณ์ เป่าทำความสะอาด	in good condition; blow clean	状态完好，吹扫清洁
เครืองมือวัด	Measuring tool	量具
เครื่องมือวัด	Measuring tool	量具
เซ็นเซอร์ตรวจจับเหล็กแผ่น	Sheet-steel detection sensor	钢板检测传感器
เซ็นเซอร์ตรวจจับไฟเบอร์	Fiber detection sensor	纤维检测传感器
เมือ่ผลการตรวจสอบเป็น	When the check result is	当检查结果为
เริ่มกะการทำงาน	Start of shift	开班
แดง ตามที่กำหนดไว้	red as specified	按规定为红色
แรงดันปั๊มน้ำมัน	Oil pump pressure	油泵压力
แสดงตัวอักษรปกติ	shows characters normally	字符显示正常
โดยบันทึก	by recording	记录
ให้ดำเนินการแก้ไขเบื้องต้นและแจ้ง	take initial corrective action and notify	进行初步处理并通知
ให้พนักงานทำการลงบันทึกก่อนเริ่มงาน และทุกครั้งที่เปลี่ยนรุ่นการผลิต	Operators record before starting work and at every model change	员工须在开工前及每次换型时记录
ไม่มีสายติดหมุนและทำงานปกติ	no cables caught in rotation and works normally	无线缆缠绕且工作正常
ไม่ยอมรับ	Reject	不接受
`;
// ---- เลือกภาษา / แปลอาการ NG ----
window.I18N_DICT += `
ชื่ออาการภาษาไทยคือค่าที่บันทึกจริง	The Thai defect name is the value actually recorded	泰文不良名称为实际记录的值
โหลดคำแปลไม่สำเร็จ ลองใหม่อีกครั้ง	Could not load translations — try again	加载翻译失败，请重试
คำแปลใช้แสดงผลเมื่อเลือกภาษา	Translations are shown when the language is set to	选择以下语言时显示翻译
กราฟ ตาราง และไฟล์	charts, tables and files	图表、表格及文件
แสดงภาษาไทยเดิม	show the original Thai	显示原泰文
ยังไม่มีอาการ	No defects yet	尚无不良现象
ไม่มีรายการ	No entries	没有记录
ช่องว่าง	Blank	空白
แปลอาการ	Translate defects	翻译不良现象
แปลอาการ NG	Translate NG defects	翻译不良现象
ไทย	Thai	泰文
`;
// ---- คำศัพท์อาการ NG (แปลอัตโนมัติ — ปุ่ม "แปลอาการ" บน Dashboard ใช้แทนที่ได้) ----
window.I18N_DICT += `
เสียรูปเข้าเครื่องไม่ได้	Deformed, cannot feed into machine	变形无法入机
หลังประกอบย้ำไปแล้ว	Found after assembly/riveting	装配铆合后发现
เสียรูป	Deformed	变形
ไม่สมบูรณ์	Incomplete	不完整
ขาเอียง	Tilted leg	脚歪
ขยุ	Crumpled	皱折
ทดสอบแรงดึง	Pull test	拉力测试
ทดสอบแรงดึงไม่ผ่าน	Pull test failed	拉力测试不合格
แรงดึงไม่ผ่าน	Pull force failed	拉力不合格
รอยขีดข่วน	Scratch	划痕
รอยขูด	Scrape mark	刮痕
รอยบุบ	Dent	凹痕
รอยกด	Press mark	压痕
บุบ	Dented	凹陷
บิ่น	Chipped	崩缺
แตก	Cracked	破裂
ร้าว	Crack	裂纹
หัก	Broken	断裂
งอ	Bent	弯曲
บิด	Twisted	扭曲
บิดเบี้ยว	Distorted	扭曲变形
เบี้ยว	Misaligned	歪斜
เอียง	Tilted	倾斜
ขาหัก	Broken leg	脚断
ขางอ	Bent leg	脚弯
ขาสั้น	Short leg	脚短
ขายาว	Long leg	脚长
ขาด	Missing	缺失
หลุด	Detached	脱落
หลวม	Loose	松动
คลอน	Wobbly	晃动
สนิม	Rust	生锈
คราบ	Stain	污渍
สกปรก	Dirty	脏污
ครีบ	Burr	毛刺
เศษ	Debris	碎屑
เศษติด	Debris attached	附着碎屑
ย้ำไม่แน่น	Rivet not tight	铆合不紧
ย้ำเบี้ยว	Rivet misaligned	铆合歪斜
ย้ำไม่ติด	Rivet not set	铆合未到位
ย้ำแตก	Rivet cracked	铆合破裂
ย้ำซ้ำ	Double riveted	重复铆合
ประกอบผิด	Wrong assembly	装配错误
ประกอบไม่ครบ	Incomplete assembly	装配不完整
ประกอบกลับด้าน	Assembled upside down	装反
ชิ้นส่วนหาย	Missing part	零件缺失
ขาดชิ้นส่วน	Missing part	缺少零件
ชิ้นส่วนบิ่น	Chipped part	零件崩缺
ชิ้นส่วนเสียรูป	Deformed part	零件变形
ชิ้นงานเป็นรอย	Marked part	工件有痕迹
เข้าเครื่องไม่ได้	Cannot feed into machine	无法入机
ติดเครื่อง	Stuck in machine	卡机
ตกในเครื่อง	Dropped in machine	掉入机器
ตกพื้น	Dropped on floor	掉落地面
เกลียวล้ม	Cross-threading	螺纹错扣
เกลียวเสีย	Damaged thread	螺纹损坏
ปั๊มไม่ขาด	Not fully punched	冲压未断
ปั๊มไม่เต็ม	Incomplete stamping	冲压不完整
ปั๊มเบี้ยว	Misaligned stamping	冲压歪斜
ไฟเบอร์ไม่ติด	Fiber not attached	纤维未贴合
ไฟเบอร์หลุด	Fiber detached	纤维脱落
ไฟเบอร์แตก	Fiber cracked	纤维破裂
ไฟเบอร์เสียรูป	Fiber deformed	纤维变形
ฉนวนแตก	Insulation cracked	绝缘破裂
ฉนวนหลุด	Insulation detached	绝缘脱落
เหล็กเสียรูป	Steel deformed	钢件变形
เพลทเสียรูป	Plate deformed	板变形
เพลทไม่สมบูรณ์	Plate incomplete	板不完整
ขนาดเกิน	Oversize	尺寸超大
ขนาดเล็ก	Undersize	尺寸过小
ยาวเกิน	Too long	过长
สั้นเกิน	Too short	过短
หนาเกิน	Too thick	过厚
บางเกิน	Too thin	过薄
สีไม่ได้	Color out of spec	颜色不合格
ผิวไม่สวย	Poor surface finish	表面不良
งานทดลอง	Trial parts	试产件
ตั้งเครื่อง	Machine setup	设备调机
ปรับเครื่อง	Machine adjustment	设备调整
ทดลองเครื่อง	Machine trial	设备试机
เปลี่ยนล็อต	Lot change	换批
เครื่องขัดข้อง	Machine fault	设备故障
`;
