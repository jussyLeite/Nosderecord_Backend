import type { Request, Response } from "express";
import { uploadFileToCloudinary } from "../../utils/upload.service.js";
import { prisma } from "../../config/prisma.js";
import { getAllDemos, getById, updateDemoStatus } from "./demo.service.js";
import { success } from "zod";
import { DemoStatus } from "@prisma/client";


export async function enviarDemoController(req: Request, res: Response) {
  try {
    const { nomeArtistico, email, mensagem } = req.body;
    const audioFileLocalPath = req.file?.path; // Caminho temporário do Multer

    if (!audioFileLocalPath) {
      return res.status(400).json({ 
        success: false, 
        message: "O ficheiro de áudio é obrigatório." 
      });
    }

    if (!nomeArtistico || !email) {
      return res.status(400).json({ 
        success: false, 
        message: "O nome artístico e o email são obrigatórios." 
      });
    }

    // 1. Envia o áudio temporário para a nuvem do Cloudinary na pasta 'demos'
    const audioUrl = await uploadFileToCloudinary(audioFileLocalPath, "demos");

    // 2. Cria o registo na tabela isolada de demos (sem tocar na tabela Song)
    const novaDemo = await prisma.demoSubmission.create({
      data: {
        nomeArtistico,
        email,
        mensagem: mensagem || null,
        audioUrl, // Guarda apenas o URL seguro do Cloudinary
        status: "PENDING",
        obs: ''
      },
    });

    return res.status(201).json({
      success: true,
      message: "Demo enviada com sucesso para avaliação!",
      data: novaDemo,
    });
  } catch (error) {
    console.error("Erro ao submeter demo:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erro interno ao processar a submissão da demo." 
    });
  }
}


export async function getAllDemo(req: Request, resp: Response) {
  try {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;

    const { demos, pagination } = await getAllDemos({ page, limit });

    return resp.status(200).json({
      success: true,
      message: "Demos fetched successfully",
      data: demos,
      pagination,
    });
  } catch (error: any) {
    return resp.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function updateStatusDemo(req: Request, 
  resp: Response)
{
  try {
    const demos = await getAllDemos();

    return resp.status(200).json({
      success: true,
      message: "Demos fetched sucessfully",
      data: demos
    });

  } catch(error: any)
  {
      return resp.status(400)
        .json({
            success: false,
            message: error.message,
        });
  }
}

function getParamId(req: Request): string {
  const { id } = req.params;

  if (typeof id !== "string" || !id) {
    throw new Error("Invalid song ID");
  }

  return id;
}


export async function getDemoById(
  req: Request,
  res: Response
)
{
  try 
  {
    const demoId = getParamId(req);
    const demo = await getById(demoId);

    return res.status(200).json({
      success: true,
      data: demo,
    });

  } catch(error: any){
     return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

export async function updateDemoStatusController(
  req: Request,
  res: Response
) {
  try {
    // Força o ID a ser string caso venha como array do Express
    const id = String(req.params.id); 
    const { status, obs } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "O ID da música é obrigatório.",
      });
    }

    // Agora o Object.values(SongStatus) funciona perfeitamente em runtime
    if (!status || !Object.values(DemoStatus).includes(status as DemoStatus)) {
      return res.status(400).json({
        success: false,
        message: `Estado inválido. Valores aceites: ${Object.values(DemoStatus).join(", ")}`,
      });
    }

    const updatedSong = await updateDemoStatus(id, status as DemoStatus, obs);

    return res.status(200).json({
      success: true,
      message: `Estado da demo atualizado para ${status} com sucesso.`,
      data: updatedSong,
    });
  } catch (error: any) {
    console.error("Erro no updateSongStatusController:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Música não encontrada.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Erro interno ao atualizar o estado da demo.",
    });
  }
}









/*

export async function sendDemoController(req: Request, res: Response) {
  try {
    const { nomeArtistico, email, mensagem } = req.body;
    const audioFileLocalPath = req.file?.path; 

    if (!audioFileLocalPath) {
      return res.status(400).json({ success: false, message: "O ficheiro de áudio é obrigatório." });
    }

    // 1. Envia o áudio temporário para o Cloudinary e obtém o URL seguro
    const audioUrl = await uploadFileToCloudinary(audioFileLocalPath, "demos");

    // 2. Guarda os dados e o URL do Cloudinary na tabela da base de dados via Prisma
    /*const novaDemo = await prisma.song.create({
      data: {
        nomeArtistico,
        email,
        mensagem,
        audioUrl, // Apenas a string do URL guardada na BD!
      },
    });  

    return res.status(201).json({
      success: true,
      message: "Demo enviada e armazenada com sucesso na nuvem!",
      data: audioUrl,
    });
  } catch (error) {
    console.error("Erro ao processar demo:", error);
    return res.status(500).json({ success: false, message: "Erro interno ao enviar a demo." });
  }
}  */