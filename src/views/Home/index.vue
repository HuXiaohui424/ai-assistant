<template>
  <div class="home-container">
    <h1 class="logo">AI助理</h1>
    <div class="checken">
      <img src="/chicken.png" alt="" />
    </div>
    <div class="text">
      <h2 class="title gradient-text">Hello,我是AI助理</h2>
      <p class="description">我是由胡小辉打造的智能助理，我不仅能……，还能……</p>
    </div>

    <ul class="tips">
      <div class="head">
        <div class="tip-text">试试这样问我</div>
        <a class="change-it-up iconfont icon-huanyihuan"> 换一换 </a>
      </div>
      <li class="centent">
        <div class="feature">功能一</div>
        <div class="feature-description">功能描述功能描述功能描述功能描述功能描述</div>
      </li>
      <li class="centent">
        <div class="feature">功能一</div>
        <div class="feature-description">功能描述功能描述功能描述功能描述功能描述</div>
      </li>
      <li class="centent">
        <div class="feature">功能一</div>
        <div class="feature-description">功能描述功能描述功能描述功能描述功能描述</div>
      </li>
    </ul>

    <div class="input-message" ref="inputMessage">
      <textarea placeholder="请将你的问题告诉我，Shift+Enter换行"></textarea>
      <button ref="amp" class="amp iconfont icon-fangda" @click="handleInputAmp"></button>
      <div class="input-message-bottom">
        <div class="option-funtions">
          <label for="fileInput"  class="iconfont icon-tupian"></label>
          <input type="file" accept="image/*" hidden multiple id="fileInput" ></input>
        </div>
        <div class="entering-message">
          <button class="iconfont icon-yuyin"></button>
          <button class="iconfont icon-fasong1 fasong"></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTemplateRef } from 'vue'
const inputMessageEle = useTemplateRef('inputMessage')
const ampEle = useTemplateRef('amp')
let ampFlag = true
function handleInputAmp() {
  if (ampFlag) {
    ampFlag = false
    inputMessageEle.value.style.height = '50%'
    ampEle.value.classList.remove('icon-fangda')
    ampEle.value.classList.add('icon-suoxiao')
  } else {
    ampFlag = true
    inputMessageEle.value.style.height = '10%'
    ampEle.value.classList.remove('icon-suoxiao')
    ampEle.value.classList.add('icon-fangda')
  }
}
</script>

<style lang="scss" scoped>
.gradient-text {
  background: linear-gradient(90deg, #edc06d, #f49e52, #edc06d, #fceac9);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-animation 3s linear infinite;
}

@keyframes gradient-animation {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 200% 50%;
  }
}

.home-container {
  $title: #f49e52;
  $center-width: 80%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100vw;
  height: 100vh;
  background: linear-gradient(to bottom, rgb(246, 245, 245), #f7f0e8);
  border-radius: 10px;
  .logo {
    font-size: 20px;
    margin-top: 5px;
    margin-left: 10px;
    color: $title;
  }

  .checken {
    width: 150px;
    height: 150px;
    margin: 0 auto;
    img {
      width: 100%;
      height: 100%;
    }
  }

  .text {
    margin: 10px auto;
    text-align: center;
    width: $center-width;
    .title {
      color: $title;
    }
    .description {
      font-size: 14px;
    }
  }

  .tips {
    width: $center-width;
    margin: 0 auto;
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      margin-bottom: 10px;

      .tip-text {
        color: #6a6a6a;
      }

      .change-it-up {
        color: rgb(251, 144, 4);
        cursor: pointer;
        font-size: 14px;
      }
    }

    li {
      display: flex;
      background-color: #fff;
      padding: 10px 10px;
      border-radius: 5px;
      margin-bottom: 10px;
      .feature {
        flex-basis: 100px;
        font-size: 16px;
        font-weight: 700;
      }

      .feature-description {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        color: #828181;
        font-size: 14px;
      }
    }
  }

  .input-message {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translate(-50%, 0);
    width: 90%;
    height: 10%;
    border: 1px solid lch(65.28% 80.82 62.9);
    border-radius: 10px;
    overflow: hidden;
    padding: 5px 10px;
    background-color: #fff;
    textarea {
      width: 100%;
      height: 70%;
      margin: 0 auto;
      font-size: 14px;
      background-color: transparent;
      scrollbar-width: none;
    }

    .amp {
      position: absolute;
      top: 5px;
      right: 5px;
      font-size: 12px;
      cursor: pointer;
    }

    button:hover,label:hover {
      font-size: 20px;
      color: #f49e52 !important;
    }

    .input-message-bottom {
      width: 100%;
      position: absolute;
      bottom: 0;
      left: 0;
      display: flex;
      justify-content: space-between;
      padding: 0 8px;

      .entering-message {
        .icon-yuyin {
          font-size: 16px;
        }

        .fasong {
          font-size: 16px;
          padding: 3px 5px 18px;
          height: 18px;
          background-color: #f6f3f3;
          color: #848282;
          border-radius: 3px;
          margin-top: -5px;
        }
      }
    }
  }
}
</style>
