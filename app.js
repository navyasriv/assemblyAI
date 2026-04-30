///#######################Navya################################/////
import { AssemblyAI } from "assemblyai";
import mysql from "mysql2";
import mariadb from "mariadb";
// const mariadb = require("mariadb");

// var pool = mysql.createPool({
//   connectionLimit: 20,
//   host: "localhost",
//   user: "root",
//   password: "",
//   database: "recording",
// });

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "recording",
  database: "recording",
  password: "recording",
});

// const pool = mariadb.createPool({
//   connectionLimit: 20,
//   host: "localhost",
//   user: "root",
//   password: "",
//   database: "recording",
// });
// console.log(pool);

// async function asyncFunction() {
//   let conn;
//   try {
//     conn = await pool.getConnection();
//     const rows = await conn.query(
//       "INSERT INTO recording_transcription_temp (recording_id, transcription_text, summarize_text) VALUES (22,'hello', 'hello');"
//     );
//     // rows: [ {val: 1}, meta: ... ]

//     // const res = await conn.query("INSERT INTO myTable value (?, ?)", [1, "mariadb"]);
//     // res: { affectedRows: 1, insertId: 1, warningStatus: 0 }
//   } finally {
//     if (conn) conn.release(); //release to pool
//   }
// }

// asyncFunction();

// var query = `INSERT INTO recording_transcription_temp (recording_id, transcription_text, summarize_text) VALUES (22,'hello', 'hello');`;
// pool.query(query, function (error, result, fields) {
//   if (error) {
//     console.log(error);
//   } else {
//     console.log(result, "1");
//   }
// });

const client = new AssemblyAI({
  apiKey: "ee2a5a6af0114ffd94c74e8c584241a2",
});
// 19147367124
const audioUrls = [
  // {
  //   name : "185543_61421596291_14539_121044",
  //   path : "./rec_files/1366_20240918-185543_61421596291_14539_121044-all.mp3",
  //   },
    {
    name : "WhatsAppAudio2024",
    path : "./rec_files/WhatsAppAudio2024-11-06 at 12.38.30 PM.mpeg",
    },
    // {
    // name : "184604_61418899323_14539_121052",
    // path : "./rec_files/1366_20240918-184604_61418899323_14539_121052-all.mp3",
    // },
    // {
    // name : "162413_61417277186_14539_121095",
    // path : "./rec_files/1366_20240918-162413_61417277186_14539_121095-all.mp3",
    // },
    // {
    // name : "155824_61452235997_14539_121095",
    // path : "./rec_files/1366_20240918-155824_61452235997_14539_121095-all.mp3",
    // },
    // {
    // name : "155246_61439537260_14539_121095",
    // path : "./rec_files/1366_20240918-155246_61439537260_14539_121095-all.mp3",
    // },
    // {
    // name : "151650_61425116575_14539_121048",
    // path : "./rec_files/1366_20240918-151650_61425116575_14539_121048-all.mp3",
    // },
    // {
    // name : "150620_61499370686_14539_121083",
    // path : "./rec_files/1366_20240918-150620_61499370686_14539_121083-all.mp3",
    // },
    // {
    // name : "145902_64212146183_14539_121083",
    // path : "./rec_files/1366_20240918-145902_64212146183_14539_121083-all.mp3",
    // },
    // {
    // name : "145525_61423848151_14539_121083",
    // path : "./rec_files/1366_20240918-145525_61423848151_14539_121083-all.mp3",
    // },
    // {
    // name : "144408_61433633015_14539_121101",
    // path : "./rec_files/1366_20240918-144408_61433633015_14539_121101-all.mp3",
    // },
    // {
    // name : "144419_61435922309_14539_121083",
    // path : "./rec_files/1366_20240918-144419_61435922309_14539_121083-all.mp3",
    // },
    // {
    // name : "144212_61417111256_14539_121098",
    // path : "./rec_files/1366_20240918-144212_61417111256_14539_121098-all.mp3",
    // },
    // {
    // name : "143224_61410401882_14539_121052",
    // path : "./rec_files/1366_20240918-143224_61410401882_14539_121052-all.mp3",
    // },
    // {
    // name : "142635_61401753911_14539_121019",
    // path : "./rec_files/1366_20240918-142635_61401753911_14539_121019-all.mp3",
    // },
    // {
    // name : "142631_61410618380_14539_121048",
    // path : "./rec_files/1366_20240918-142631_61410618380_14539_121048-all.mp3",
    // },
    // {
    // name : "141938_61411055811_14539_121012",
    // path : "./rec_files/1366_20240918-141938_61411055811_14539_121012-all.mp3",
    // },
    // {
    // name : "141706_61295706381_14539_121019",
    // path : "./rec_files/1366_20240918-141706_61295706381_14539_121019-all.mp3",
    // },
    // {
    // name : "141206_61452644511_14539_121083",
    // path : "./rec_files/1366_20240918-141206_61452644511_14539_121083-all.mp3",
    // },
    // {
    // name : "175241_61468839716_14539_121037",
    // path : "./rec_files/1366_20240918-175241_61468839716_14539_121037-all.mp3",
    // },
    // {
    // name : "175022_61468454245_14539_121106",
    // path : "./rec_files/1366_20240918-175022_61468454245_14539_121106-all.mp3",
    // },
    // {
    // name : "174607_61421400979_14539_121044",
    // path : "./rec_files/1366_20240918-174607_61421400979_14539_121044-all.mp3",
    // },
    // {
    // name : "174358_61451250029_14539_121106",
    // path : "./rec_files/1366_20240918-174358_61451250029_14539_121106-all.mp3",
    // },
    // {
    // name : "173259_61410769514_14539_121071",
    // path : "./rec_files/1366_20240918-173259_61410769514_14539_121071-all.mp3",
    // },
    // {
    // name : "172720_61431605032_14539_121082",
    // path : "./rec_files/1366_20240918-172720_61431605032_14539_121082-all.mp3",
    // },
];

const detectLanguage = function (AudioUrl) {
  return new Promise(async function (resolve, reject) {
    try {
      let params = {
        audio: AudioUrl.path,
        audio_start_from: 10000,
        audio_end_at: 20000,
        language_detection: true,
        speech_model: "nano",
      };
      let transcript = await client.transcripts.transcribe(params);

      if (transcript.status === "error") {
        reject("somthing went wrong.");
      } else {
        resolve({
          data: transcript,
          id: AudioUrl.name,
        });
      }
    } catch (err) {
      reject(err);
    }
  });
};

const transcriptAudio = function (AudioUrl, AudioLang = null) {
  return new Promise(async function (resolve, reject) {
    try {
      let params = {
        audio: AudioUrl.path,
        speaker_labels: true,
        // sentiment_analysis: true,
        entity_detection: true,
        language_code: AudioLang || "en",
        speech_model: "best",
      };
      let transcript = await client.transcripts.transcribe(params);

      // const questions = [
      //   {
      //     question: "Summarize the conversation.",
      //     answer_format: "short sentence"
      //   },
      //   {
      //     question: "Is the agent impersonating or directly identifying himself/herself calling from any popular U.S. brand.",
      //     context: "Popular U.S. brands from Airlines, Software/IT companies, Reservation/Booking companies etc",
      //     answer_format: "yes/no",
      //   },
      //   {
      //     question: "Is the agent asking for payment, bank or card details.",
      //     answer_options: ['yes', 'no', 'not sure']
      //   },
      //   {
      //     question: "Is the agent asking for the access of customer's Computer/PC/Laptop.",
      //     answer_options: ['yes', 'no', 'not sure']
      //   },
      //   {
      //     question: "Is there anything illegal or abuse or scam in the conversation.",
      //     answer_format: "yes/no"
      //   },
      // ];
      // const prompt =
      //   "check if the agent is trying to scam in this transcription.";

      // const { response } = await client.lemur.task({
      //   transcript_ids: [transcript.id],
      //   questions: questions,
      //   final_model: 'anthropic/claude-instant-1-2',
      //   // context: 'Specific context of the conversation',  // This provides additional background to the model
      //   answer_format: 'concise'
        
      // });
      if (transcript.status === "error") {
        reject("somthing went wrong.");
      } else {
        resolve({
          data: transcript,
          // summary: response,
          id: AudioUrl.name,
        });
      }
    } catch (err) {
      reject(err);
    }
  });
};

audioUrls.forEach((audio) => {
  detectLanguage(audio)
    .then(function (response) {
      // console.log(response);
      // check for all languages
      let language = response.data.language_code || "en";
      transcriptAudio(audio, language)
        .then(function (response) {
          // console.log(response.data);
          if (response) {
            // var query = `INSERT INTO recording_transcription_temp (recording_id, transcription_text, summarize_text,is_error, summarize_text_error) VALUES ("${response.id}", "${response.data.text}", "${response.summary}","0", "0")`;
            // // console.log(query);

            // pool.query(query, function (error, result, fields) {
            //   if (error) {
            //     console.log(error);
            //   } else {
            //     console.log(result, "1");
            //   }
            // });
            console.log("\n-ID of RECORDING:----------------\n");
            console.log(response.id);
            // console.log("\n-Text :----------------\n");
            // console.log(response.data.text);
            console.log("\n-Utterances:----------------\n");
            response.data.utterances.forEach((ud) => {
              console.log(`Speaker ${ud.speaker}: ${ud.text}`);
            });

            //  console.log("\n-Entity Detection :----------------\n");
            // console.log(response.data.entities);

            // console.log("\n-Summary:----------------\n");
            // console.log(response.summary);
            // console.log("\n------------------------------------------\n");
          }
        })
        .catch(function (err) {
          console.log("ERROR REJECT", err);
          // var query = `INSERT INTO recording_transcription_temp (is_error, summarize_text_error) VALUES (1, 1)`;
          // console.log(query);
          // pool.query(query, function (error, result, fields) {
          //   if (error) {
          //     console.log(error);
          //   } else {
          //     console.log(result);
          //   }
          // });
        });
    })
    .catch(function (err) {
      console.log("ERROR REJECT", err);
    });
});

// transcriptAudio(audioUrls[i]).then(function(response){
//   console.log(response);
// });
