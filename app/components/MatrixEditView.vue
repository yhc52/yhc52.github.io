<script setup lang="ts">
import FractionInput from '~/components/FractionInput.vue';
import type { Matrix } from '~/math/Matrix';

const matrix = defineModel<Matrix>();
</script>

<template>
  <div class="flex px-[8px] items-center">
    <span class="text-default">(</span>
    <div
      class="grid m-[8px] max-w-fit max-h-fit gap-[4px]"
      :style="{ gridTemplateColumns: '1fr '.repeat(matrix?.columnCount ?? 0),
                gridTemplateRows: '1fr '.repeat(matrix?.rowCount ?? 0) }"
    >
      <!-- eslint-disable-next-line vue/valid-v-for -->
      <FractionInput
        v-for="(_, index) in matrix?.asArray()"
        v-model="matrix!.asArray()[index]"
        class="w-16"
      />
    </div>
    <span class="text-default">)</span>
  </div>
</template>
