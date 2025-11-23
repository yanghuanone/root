<template>
  <view class="soil-form-container">
    <!-- 表单容器（带滚动，避免键盘遮挡） -->
    <scroll-view 
      class="form-scroll" 
      scroll-y 
    >
	<!-- 1. 总镉含量（number类型） -->
	    <view class="form-item">
	       <view class="item-label">总镉含量（mg/kg)</view>
	       <input 
	      class="item-input"
	      type="number"
	      placeholder="必填"
	      placeholder-style="color:#ccc"
	      v-model.number="soilData.cadmium"
	    />
	  </view>
	  
		
	 <!-- 2. pH(number类型） -->
		 <view class="form-item">
		   <view class="item-label">pH</view>
		   <input 
		     class="item-input"
		     type="number"
		     placeholder="可选，如：6.21"
		     placeholder-style="color:#ccc"
		     v-model.number="soilData.ph"
		   />
		 </view>

		 <!-- 3. 有效态硅含量 -->
		 <view class="form-item">
		   <view class="item-label">有效态硅含量（mg/kg)</view>
		   <input 
		     class="item-input"
		     type="number"
		     placeholder="可选，如：112"
		     placeholder-style="color:#ccc"
		     v-model.number="soilData.silicon"
		   />
		 </view>
		 
		 <!-- 4. 有机质含量 -->
		 <view class="form-item">
		   <view class="item-label">有机质含量（g/kg)</view>
		   <input 
		     class="item-input"
		     type="number"
		     placeholder="可选，如：42.6"
		     placeholder-style="color:#ccc"
		     v-model.number="soilData.organicMatter"
		   />
		 </view>
		 
		 <!-- 5. 有效态硒含量 -->
		 <view class="form-item">
		   <view class="item-label">有效态硒含量（mg/kg)</view>
		   <input 
		     class="item-input"
		     type="number"
		     placeholder="可选，如：0.047"
		     placeholder-style="color:#ccc"
		     v-model.number="soilData.selenium"
		   />
		 </view>
		 
		 <!-- 6. 有效态锰含量 -->
		 <view class="form-item">
		   <view class="item-label">有效态锰含量（mg/kg)</view>
		   <input 
		     class="item-input"
		     type="number"
		     placeholder="可选，如：31.2"
		     placeholder-style="color:#ccc"
		     v-model.number="soilData.manganese"
		   />
		 </view>
		 <!-- 提交按钮（固定在底部） -->
		 <view class="submit-btn-container">
		   <button 
		     class="submit-btn"
			 @click="handleSubmit"
			 :loading="isSubmitting"  
			 :disabled="isSubmitting"  
		   >
		     提交土壤数据
		   </button>
		 </view>
		 
	    <!-- 措施 -->
	    <view class="methods">
			<view class="explain" v-show="!isShow">
				<p>本软件基于江西省农业关键核心技术攻关课题（耕地质量提升及受污染耕地安全利用技术）的大量稻谷和土壤数据而开发。通过模型预测稻谷Cd含量及判断是否超标，并提供超标情况下的土壤调理措施及优先级别，旨在提高安全利用的精准性。</p>
				<p style="text-align: center;">本软件由江西农业大学和江西省红壤及种质资源研究所研发</p>
			</view>
		  <view class="isExceed" v-show="isShow" >
		  	{{calculateDosage.cadmium === 0 ? '预测稻谷Cd含量不超标，无需上措施。':'预测稻谷Cd含量超标，需上措施。'}}
		  </view>
		  <view class="methods-items" v-show="isShowMethods">
		
		  	<view class="methods-item">
		  	  	预测稻谷Cd含量（mg/kg）：
				
		  	    <view class="calculateDate">{{calculateDosage.cadmium}}</view>
		  	  </view>
			  	<view class="methods-items">推荐施用投入品及用量如下：</view>  
		  	  <view class="methods-item">
		  		1、生石灰（kg/亩）:
		  		<view class="calculateDate">{{calculateDosage.quicklime}}</view>
		  	  </view>
		  	<view class="methods-item">
		  		2、硅肥 (kg/亩) :
		  		<view class="calculateDate">{{calculateDosage.siliconFertilizer}}</view>
		  	</view>
		  	<view class="methods-item">
		  		3、有机肥（kg/亩) :
		  		<view class="calculateDate">{{calculateDosage.organicFertilizer}}</view>
		  	</view>
		  	<view class="methods-item">
		  		4、硒肥（g/亩） :
		  		<view class="calculateDate">{{calculateDosage.seleniumFertilizer}}</view>
		  	</view>
		  	<view class="methods-item">
		  		5、锰肥（kg/亩） :
		  		<view class="calculateDate">{{calculateDosage.manganeseFertilizer}}</view>
		  	</view>
			<!-- 使用说明 -->
			<view class="instructions">
				使用说明：
			    <view class="instructions-item">
					1、调控优先级别从上到下依次递减；
				</view>
				<view class="instructions-item">
					2、用量为有效含量或元素含量，用户请根据实际情况确定措施，并进行用量折算；
				</view>
				<view class="instructions-item">
					3、总镉含量必须输入，其他值如果未输入，则默认按平均值计算。
				</view>
			</view>
			</view>
	     </view>
	 </scroll-view>
	</view>
</template>	

<script>
export default {
  data() {
    return {
      soilData: {
        ph: undefined, // 土地PH值（可选）
        cadmium: undefined, // 镉含量（必填）
        silicon: undefined, // 硅含量（可选）
        organicMatter: undefined, // 有机质含量（可选）
        selenium: undefined, // 硒含量（可选）
        manganese: undefined // 锰含量（可选）
      },
	  calculateDosage:{
		  cadmium:null,//预测稻谷中Cd的含量
		  quicklime:null, //生石灰
		  siliconFertilizer:null,//硅肥
		  organicFertilizer:null,//有机肥
		  seleniumFertilizer:null,//硒肥
		  manganeseFertilizer:null,//锰肥
	  },
      isSubmitting: false, // 提交按钮是否禁用
	  isShow:false ,//是否显示 措施容器
	  isShowMethods:false//是否显示措施
    };
  },
  methods: {
	  // 按提交按钮提交土壤数据给后端，并接收到措施数据，渲染措施
	 handleSubmit(){
		 //禁用提交按钮
		 this.isSubmitting = true
		 // 发起请求前显示“计算中”提示
		uni.showLoading({ title: "正在计算措施...", mask: true }); 
		 //如果输入的镉为无效值提示
		 if(this.soilData.cadmium === undefined || this.soilData.cadmium === null || this.soilData.cadmium <= 0){
			 uni.showToast({
			       title: "镉含量为必填项，请输入正数",
			       icon: "none",
			       duration: 1500
			     });
				 this.isSubmitting = false
				 return 0;
		 }
		 uni.request({
		    url:'http://119.29.134.85:8081',
			method:'POST',
			data:this.soilData,
			success:res=>{
				console.log(res);
				console.log(res.data);
				this.calculateDosage = res.data.data
				console.log('请求成功但还未进入判断',res.data)
				console.log('请求成功但还未进入判断',this.calculateDosage)
				// 展示措施容器
				this.isShow = true
				// 判断是否超标 超标则显示具体措施
				if(this.calculateDosage.cadmium === 0){
					this.isShowMethods =  false;
				}
				else{
					this.isShowMethods =  true;
				}
				//提交成功后清空表单（复用初始值）
				 this.soilData = { ...this.initSoilData };
				

			},
			fail:err=>{
				console.log(err);
			},
			complete:(res)=>{
				this.isSubmitting = false
				uni.hideLoading()
			}
					 	
		})
	 } 
  }
};
</script>

<style scoped>
/* 页面容器：全屏布局 */
.soil-form-container {
  width: 100%;
  min-height: 100vh;
  padding: 20px 16px;
  box-sizing: border-box;
  background-color: #f5f5f5;
}

/* 滚动容器：避免键盘遮挡 */
.form-scroll {
  width: 100%;
  margin-bottom: 24px;
}

/* 表单项：上下间距 + 横向布局  + 阴影*/
.form-item {
  display: flex;
  align-items: center;
  width: 100%;
  height: 56px;
  padding: 0 12px;
  margin-bottom: 16px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  box-sizing: border-box;
}

/* 表单项标签：固定宽度 + 文字对齐 */
.form-item .item-label {
  width: 120px;
  font-size: 16px;
  color: #333;
  text-align: left;
}

/* 输入框：自适应宽度 + 清除默认样式 */
.item-input {
  flex: 1;
  height: 100%;
  font-size: 16px;
  color: #666;
  border: none;
  outline: none;
  background: transparent;
}

/* 输入框占位符样式（已在template中设置，此处备用） */
.item-input::placeholder {
  color: #ccc;
}

/* 提交按钮容器 下边间距 */
.submit-btn-container {
  margin-bottom: 10px;
}

/* 提交按钮样式：自定义颜色 + 圆角 */
.submit-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  color: #fff;
  background-color: #1AA034; /* 与之前新闻列表导航栏同色，保持风格统一 */
  border-radius: 24px;
}

/* 按钮禁用状态：降低透明度 */
.submit-btn[disabled] {
  opacity: 0.7;
}


/* 措施容器: 布局 + 上下间距 + 阴影 */
.methods{
	display: flex;
	flex-direction: column;
	padding: 12px;
	margin-bottom: 16px;
	background-color: #fff;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0,0,0,0.05);
	
}

/* 说明：字体大小 */
.explain{
	font-size: 19px;
}
/* 措施项:  文字对齐  */
.methods-item{
	display: flex;
	justify-content: space-between;
	align-content: center;
	height: 40px;
	line-height: 40px;
}
/* 显示是否超标盒子 */
.isExceed{
	padding: 0 10px;
	color: red;
}

/* 建议施加量： 标红加粗加大*/
.calculateDate{
	padding: 0 10px;
	font-size: 20px;
	font-weight: bold;
	color: red;
}

/* 说明容器 ： 上下间距*/
.instructions{
	margin: 10px ;
}

/* 说明项 ：下间距 */
.instructions-item{
	margin-bottom: 10px;
}
</style>