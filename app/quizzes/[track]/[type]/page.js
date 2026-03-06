import { notFound } from "next/navigation";
import SiteChrome from "../../../components/siteChrome";
import { getQuizTrack } from "../../quizData";
import QuizExperience from "./quizExperience";

export default async function QuizTypePage({ params }) {
  const { track, type } = await params;
  const trackData = getQuizTrack(track);
  const quizType = Number(type);

  if (!trackData || ![1, 2, 3, 4].includes(quizType)) {
    notFound();
  }

  return (
    <SiteChrome>
      <QuizExperience track={track} type={quizType} trackData={trackData} />
    </SiteChrome>
  );
}
