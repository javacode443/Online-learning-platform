const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '平台资讯',
					icon: 'icon-common1',
					child:[
						{
							name:'平台资讯',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '课程信息',
					icon: 'icon-common4',
					child:[
						{
							name:'课程信息',
							url:'/index/kechengxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: " 在线学习平台"
        } 
    }
}
export default config
