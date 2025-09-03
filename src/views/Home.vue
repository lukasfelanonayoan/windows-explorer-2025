<template>
  <div id="theme-main">
    <section>
      <div class="folder-show">
        <h4>Main Folder</h4>
        <ul class="list-folder">
          <li @click="backFolder()" v-if="folderBefore.length > 0">....</li>
          <li
            v-for="item in mainFolder"
            :key="item.id"
            @click="
              item.type === 'folder' ? openFolder(item.id, 'back') : downloadFile(item.id)
            "
          >
            {{ item.name }}
          </li>
        </ul>
      </div>
    </section>
    <section>
      <div class="folder-show">
        <h4>Show Folder</h4>
        <ul class="list-folder">
          <li
            v-for="item in subFolder"
            :key="item.id"
            @click="
              item.type === 'folder' ? openFolder(item.id, 'next') : downloadFile(item.id)
            "
          >
            {{ item.name }}
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "HomePage",
  data() {
    return {
      mainFolder: [],
      subFolder: [],
      folderBefore: [],
    };
  },
  mounted() {
    this.openFolder(null, "next");
  },
  methods: {
    async backFolder() {
      this.folderBefore.pop();
      let idFolder = null;

      this.subFolder = this.mainFolder;
      this.mainFolder = [];

      if (this.folderBefore.length - 2 >= 0) {
        idFolder = this.folderBefore[this.folderBefore.length - 2];
      }

      const urlFolder =
        "http://localhost:3000/folders/" + (idFolder !== null ? idFolder : "");

      const urlFiles =
        "http://localhost:3000/files/get-files/" + (idFolder != null ? idFolder : "");
      if (this.folderBefore.length !== 0) {
        try {
          const response = await fetch(urlFolder);
          const responseFiles = await fetch(urlFiles);

          if (!response.ok && !responseFiles.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }

          const folderTemp = [];
          const data = await response.json();
          for (let i = 0; i < data.length; i++) {
            const dataFolder = {
              id: data[i].id,
              name: data[i].name,
              type: "folder",
            };
            folderTemp.push(dataFolder);
          }

          const dataFile = await responseFiles.json();
          for (let i = 0; i < dataFile.length; i++) {
            const dataFolder = {
              id: dataFile[i].id,
              name: dataFile[i].name,
              type: "file",
            };
            folderTemp.push(dataFolder);
          }

          if (folderTemp.values !== this.subFolder.values) {
            this.mainFolder = folderTemp;
          }
        } catch (error) {
          console.error("Ada masalah saat mengambil data:", error);
        }
      }
    },

    async openFolder(idFolder, step) {
      const urlFolder =
        "http://localhost:3000/folders/" + (idFolder != null ? idFolder : "");
      const urlFiles =
        "http://localhost:3000/files/get-files/" + (idFolder != null ? idFolder : "");

      try {
        const response = await fetch(urlFolder);
        const responseFile = await fetch(urlFiles);
        if (step == "next") {
          this.mainFolder = this.subFolder;
          this.subFolder = [];
        } else {
          this.folderBefore.pop();
          this.subFolder = [];
        }

        if (idFolder !== null) {
          this.folderBefore.push(idFolder);
        }

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        for (let i = 0; i < data.length; i++) {
          const dataFolder = {
            id: data[i].id,
            name: data[i].name,
            type: "folder",
          };
          this.subFolder.push(dataFolder);
        }

        const dataFile = await responseFile.json();
        for (let i = 0; i < dataFile.length; i++) {
          const dataFolder = {
            id: dataFile[i].id,
            name: dataFile[i].name,
            type: "file",
          };
          this.subFolder.push(dataFolder);
        }
      } catch (error) {
        console.error("Ada masalah saat mengambil data:", error);
      }
    },

    async downloadFile(idFile) {
      const urlFiles = "http://localhost:3000/files/download-files/" + idFile;
      console.log("Akan melakukan download file di dalam sini");
      try {
        const response = await fetch(urlFiles);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
      } catch (error) {
        console.error("Ada masalah saat mengambil data:", error);
      }
    },
  },
};
</script>

<style scoped>
#theme-main {
  width: 100%;
  display: flex;
}

section {
  width: 50%;
  padding: 1rem 2rem;
  border: 3px solid black;
}

h4 {
  border-bottom: 3px solid black;
}

.list-folder li {
  text-align: start;
  cursor: pointer;
}
.list-folder li:hover {
  text-decoration: underline;
}
</style>
