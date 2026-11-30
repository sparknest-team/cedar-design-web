---
---

`@sparknest/*` 四个包全部改用 npm 正式版 1.6.0，删除 `vendor/sparknest/*.tgz` 候选包与对应 `overrides`；顺带清掉两个依赖升级后遗留的僵尸补丁（`source-map-js@1.2.2`、`@vuepress/plugin-slimsearch@2.0.0-rc.63`），并把补丁门禁改成「正向校验补丁文件存在 + 反向拦截未被引用的孤儿补丁」。

文档类依赖（`@vuepress/*`、`vuepress`、`vuepress-theme-hope`、`vue-router`）的精确版本号改为 `^` 范围，下限对齐实际安装版本。

改动只涉及开发依赖、lockfile 与质量脚本，不改变发布产物，故为空 changeset。
