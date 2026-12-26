<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
import bunnyBg from './assets/BUNNYL.png'

function penis() {
  document.body.style.backgroundImage = `url(${bunnyBg})`;
  document.body.style.backgroundSize = "100%";
  document.body.style.backgroundRepeat = "round";
}

</script>

<template>
  <div class="app-layout">
    <div class="scroll-area">
      <div class="page-layout">
        <div>
          <h2 class="sidebar-title">Rbx Protocol Reference</h2>
        </div>
        <div class="page-content">
          <aside class="sidebar div-scrollable">
            <Sidebar />
          </aside>

          <main class="content">
            <div class="content-inside">
              <RouterView />
            </div>
          </main>
        </div>
      </div>
    </div>
    <footer class="footer">
      <span>Maintained by Angus · INFORMATIONAL PURPOSE ONLY · <a type="button" @click="penis()">WIP</a>
      </span>
    </footer>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.scroll-area {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  scrollbar-width: thin;
  scrollbar-color: var(--edge) transparent;
  /* no scrollbar-gutter needed here, see note below */
}

.page-layout {
  display: flex;
  flex-direction: column;


  margin-left: auto;
  margin-right: auto;
  width: 100%;
  max-width: 1260px;


  padding: 16px 16px 0px 16px;
  margin-top: 8px;
}

.page-content {
  display: flex;
  flex-direction: row;
  padding: 8px 8px 0px 8px;
  gap: 32px;
}


.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 12px;
  border-top: 1px solid var(--edge);
  color: var(--text-muted, #888);
  text-align: center;
  width: 100%;
  padding: 10px 16px;
}

.sidebar {
  width: 340px;
  flex-shrink: 0;
  align-self: flex-start;
  position: sticky;
  top: 8px;
  max-height: calc(100vh - 140px);
  /*border-right: 1px solid var(--edge);*/
  overflow-y: auto;
}

.content {
  flex: 1;
  min-width: 0;
}

.content-inside {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 28px;
  padding-top: 16px;

  /*
  margin-left: auto;
  margin-right: auto;
  max-width: 1000px;
  */
  margin-bottom: 8px;
}
</style>
