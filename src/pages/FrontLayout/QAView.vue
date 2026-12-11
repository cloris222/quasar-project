<template>
  <div id="QAView">
    <div class="container">
      <!-- 麵包屑 -->
      <div class="row">
        <div class="col-12">
          <q-breadcrumbs class="text-primary q-mb-lg" active-color="grey">
            <template #separator>
              <q-icon
                size="1.5em"
                name="chevron_right"
                color="primary"
              />
            </template>
            <q-breadcrumbs-el label="首頁" icon="home" to="/" />
            <q-breadcrumbs-el label="常見Q&A" icon="help_center" />
          </q-breadcrumbs>
        </div>
      </div>

      <div class="row phone q-mt-lg">
        <div class="col-12 phone_head bg-primary text-white">
          <div class="left">
            <q-icon name="mdi-chevron-left" />
            99+
            桌下吧
          </div>
          <div class="right">
            <q-icon name="mdi-magnify" size="md" class="q-mr-sm" />
            <q-icon name="mdi-phone" size="md" class="q-mr-sm" />
            <q-icon name="mdi-menu" size="md" />
          </div>
        </div>
      </div>

      <!-- Q&A -->
      <q-parallax :height="1950" :speed="0.5">
        <template #media>
          <img src="@/assets/qa/qabg7.jpg" class="parallaxImg">
        </template>

        <template #content="scope">
          <div
            class="absolute column items-center"
            :style="{
              opacity: 0.8 + (1 - scope.percentScrolled) * 0.55,
              top: (scope.percentScrolled * 30) + '%',
              left: 0,
              right: 0
            }"
          >
            <div class="row">
              <template v-for="(faq, i) in faqs" :key="faq.question">
                <!-- question -->
                <div :class="['col-12', `q${i + 1}`]">
                  <div class="question">
                    <div class="question_avatar">
                      <q-avatar>
                        <img :src="getAvatarUrl(faq.asker, AVATAR_PALETTES.guest)">
                      </q-avatar>
                    </div>
                    <div class="question_text">
                      {{ faq.question }}
                    </div>
                  </div>
                </div>
                <!-- answer -->
                <div :class="['col-12', `a${i + 1}`]">
                  <div class="answer">
                    <div class="answer_text">
                      <template v-for="(line, j) in faq.answer" :key="j">
                        <br v-if="j > 0">
                        {{ line }}
                      </template>
                    </div>
                    <div class="answer_avatar">
                      <q-avatar>
                        <img :src="user.avatar">
                      </q-avatar>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </template>
      </q-parallax>

      <!-- phone_footer -->
      <!-- <div class="row phone_footer">
        <div class="col-12  bg-primary text-white">
          <div class="left">
            <q-icon name="mdi-plus" size="md" class="q-mr-sm" />
            <q-icon name="mdi-camera" size="md" class="q-mr-sm" />
            <q-icon name="mdi-image-area" size="md" />
          </div>
          <div class="right">
            <q-icon name="mdi-microphone" class="q-ml-auto" size="md" />
          </div>
        </div>
      </div> -->
    </div>
  </div>
  <!-- footer -->
  <div id="footer">
    <div class="container">
      <div class="row">
        <div class="col-12">
          <div class="info_area">
            地址 : 新北市泰山區貴子里致遠新村55之1號
            <br>
            電話 : 02-23941157
            <br>
            E-mail : admin@gmail.com
            <br>
            營業時間 : 早上10:00至晚上23:00 每週三公休
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <div class="btn_area">
            <q-btn icon="mdi-facebook" outline rounded color="secondary" class="q-mr-lg" />
            <q-btn icon="mdi-instagram" outline rounded color="secondary" class="q-mr-lg" />
            <q-btn icon="mdi-twitter" outline rounded color="secondary" />
          </div>
        </div>
        <div class="col-12">
          <div class="copyright">
            Copyright © 2023 Yung Chien Yang. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { onMounted, onUnmounted } from 'vue'
import { useUserStore } from 'src/stores/users'
import { getAvatarUrl, AVATAR_PALETTES } from '@/utils/avatar.js'

const user = useUserStore()

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    asker: 'Maria Mitchell',
    question: '店內可以租桌遊嗎？',
    answer: ['目前沒有提供出租。', '疫情期間建議買新遊戲回家比較安心喔。']
  },
  {
    asker: 'Amanda Mitchell',
    question: '可以帶生日蛋糕去慶生嗎？',
    answer: ['可以帶蛋糕喔，跟外食一樣垃圾幫忙帶走或酌收$200處理費。 有冷藏冰箱可以借冰在冰箱。']
  },
  {
    asker: 'abc Mitchell',
    question: '當天想玩但是沒辦法預約怎麼辦？',
    answer: ['網路預約只提供隔天到60天內的預約， 當天要來玩的話可以直接撥店內電話詢問位子喔。']
  },
  {
    asker: 'edf Mitchell',
    question: '可以純去店內喝飲料或精釀啤酒跟朋友聊天嗎？',
    answer: ['不論是要開會、打SWITCH或是喝酒聊天都很適合喔。 桌下吧隨時歡迎您的到來！']
  },
  {
    asker: 'happy Mitchell',
    question: '我該如何修改或取消我的預約？',
    answer: ['如果有修改或取消預約的需求，請直接撥電話至店裡諮詢喔。 電話：02-23941157']
  }
]

let animationContext

const QAAnimation = function () {
  for (let i = 1; i <= faqs.length; i++) {
    gsap.timeline({
      scrollTrigger: {
        trigger: `.q${i}`,
        start: 'top 85%',
        once: true
      },
      defaults: {
        duration: 1,
        ease: 'back'
      }
    })
      .from(`.q${i}`, { y: 100, opacity: 0 })
      .from(`.a${i}`, { y: 100, opacity: 0 }, '-=0.5')
  }
}

onMounted(() => {
  animationContext = gsap.context(QAAnimation)
})

onUnmounted(() => {
  animationContext?.revert()
})
</script>
