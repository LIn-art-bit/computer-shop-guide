<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const searchForm = reactive({
  keyword: '',
  category: '',
  priceRange: [0, 10000],
})

const categories = ref([
  { label: '笔记本电脑', value: 'laptop' },
  { label: '台式机', value: 'desktop' },
  { label: '显卡', value: 'gpu' },
  { label: '处理器', value: 'cpu' },
  { label: '内存', value: 'memory' },
  { label: '硬盘', value: 'storage' },
])

const recommendProducts = ref([
  {
    id: 1,
    name: 'MacBook Pro 14寸',
    price: 15999,
    image: 'https://via.placeholder.com/200x150',
    rating: 4.8,
    description: 'Apple M2 Pro芯片，16GB内存，512GB SSD',
  },
  {
    id: 2,
    name: 'ThinkPad X1 Carbon',
    price: 12999,
    image: 'https://via.placeholder.com/200x150',
    rating: 4.6,
    description: '第11代Intel Core i7，16GB内存，1TB SSD',
  },
  {
    id: 3,
    name: '华硕ROG游戏本',
    price: 8999,
    image: 'https://via.placeholder.com/200x150',
    rating: 4.5,
    description: 'RTX 4060显卡，AMD Ryzen 7，16GB内存',
  },
  {
    id: 4,
    name: 'Dell XPS 13',
    price: 7999,
    image: 'https://via.placeholder.com/200x150',
    rating: 4.7,
    description: '13.3寸4K触屏，Intel Core i7，16GB内存',
  },
])

const handleSearch = () => {
  ElMessage.success('搜索功能开发中...')
  console.log('搜索参数:', searchForm)
}

const handleProductClick = product => {
  ElMessage.info(`点击了产品: ${product.name}`)
}
</script>

<template>
  <div class="home-container">
    <!-- 欢迎横幅 -->
    <el-card class="welcome-banner" shadow="never">
      <div class="banner-content">
        <h2>欢迎来到电脑商城导购系统</h2>
        <p>为您推荐最适合的电脑产品，让购买决策更简单</p>
      </div>
    </el-card>

    <!-- 搜索区域 -->
    <el-card class="search-section" shadow="never">
      <template #header>
        <div class="card-header">
          <span>产品搜索</span>
        </div>
      </template>

      <el-form :model="searchForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="关键词">
              <el-input v-model="searchForm.keyword" placeholder="请输入产品关键词" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="分类">
              <el-select
                v-model="searchForm.category"
                placeholder="请选择分类"
                clearable
                style="width: 100%"
              >
                <el-option
                  v-for="item in categories"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="价格范围">
              <el-slider
                v-model="searchForm.priceRange"
                range
                :min="0"
                :max="30000"
                :step="100"
                show-stops
              />
            </el-form-item>
          </el-col>
          <el-col :span="2">
            <el-form-item>
              <el-button type="primary" @click="handleSearch" icon="Search"> 搜索 </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 推荐产品 -->
    <el-card class="products-section" shadow="never">
      <template #header>
        <div class="card-header">
          <span>推荐产品</span>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="6" v-for="product in recommendProducts" :key="product.id">
          <el-card
            class="product-card"
            :body-style="{ padding: '0px' }"
            shadow="hover"
            @click="handleProductClick(product)"
          >
            <img :src="product.image" class="product-image" />
            <div class="product-info">
              <h4 class="product-name">{{ product.name }}</h4>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-footer">
                <span class="product-price">¥{{ product.price.toLocaleString() }}</span>
                <el-rate
                  v-model="product.rating"
                  disabled
                  show-score
                  text-color="#ff9900"
                  score-template="{value}"
                  size="small"
                />
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.home-container {
  .welcome-banner {
    margin-bottom: $spacing-lg;

    .banner-content {
      text-align: center;
      padding: $spacing-xl 0;

      h2 {
        color: $primary-color;
        margin-bottom: $spacing-md;
        font-size: $font-size-extra-large;
      }

      p {
        color: $text-secondary;
        font-size: $font-size-medium;
      }
    }
  }

  .search-section {
    margin-bottom: $spacing-lg;
  }

  .products-section {
    .product-card {
      cursor: pointer;
      transition: transform 0.2s;
      height: 100%;

      &:hover {
        transform: translateY(-2px);
      }

      .product-image {
        width: 100%;
        height: 150px;
        object-fit: cover;
      }

      .product-info {
        padding: $spacing-md;

        .product-name {
          color: $text-primary;
          margin-bottom: $spacing-sm;
          font-size: $font-size-medium;
          font-weight: 500;
        }

        .product-desc {
          color: $text-secondary;
          font-size: $font-size-small;
          margin-bottom: $spacing-md;
          line-height: 1.4;
        }

        .product-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .product-price {
            color: $danger-color;
            font-size: $font-size-large;
            font-weight: 600;
          }
        }
      }
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    span {
      font-weight: 500;
      color: $text-primary;
    }
  }
}
</style>
