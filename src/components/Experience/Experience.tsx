import { getTranslations } from "next-intl/server";
import { FaBuilding } from "react-icons/fa";
import { Card, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { FiCalendar, FiMapPin } from "react-icons/fi";

type ExperienceItem = {
  company: string;
  position: string;
  roleSummary?: string;
  period: string;
  location: string;
  description: string;
  highlights?: string[];
  skills: string[];
  current: boolean;
};

export const Experience = async () => {
  const t = await getTranslations("experience");
  const rawItems = t.raw("items") as Record<string, Omit<ExperienceItem, "current">>;
  const experiences: ExperienceItem[] = [
    { ...rawItems.gft, current: true },
    ...(rawItems.orlandiaAgua ? [{ ...rawItems.orlandiaAgua, current: false }] : []),
    { ...rawItems.orlandia, current: false },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground dark:text-white">
              {t("title")}
            </h2>
            <p className="text-foreground/80 dark:text-white/90 text-lg">
              {t("subtitle")}
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>

            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp) => (
                <div key={`${exp.company}-${exp.position}`} className="relative">
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-6 w-4 h-4 rounded-full border-4 border-background ${
                      exp.current ? "bg-primary shadow-glow" : "bg-muted"
                    }`}
                  ></div>

                  {/* Card */}
                  <Card shadow="soft" interactive="hover" className="ml-16">
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-foreground dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors duration-300">
                            {exp.position}
                          </h3>
                          <div className="flex items-center text-primary font-semibold mt-1">
                            <FaBuilding className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                            {exp.company}
                            {exp.current && (
                              <Badge
                                variant="default"
                                className="ml-3 text-xs group-hover:shadow-md transition-shadow duration-300"
                              >
                                  {t("current")}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-sm text-foreground/70 dark:text-white/80 mt-2 md:mt-0 md:text-right">
                          <div className="flex items-center md:justify-end mb-1">
                            <FiCalendar className="h-4 w-4 mr-1 group-hover:text-primary transition-colors duration-300" />
                            {exp.period}
                          </div>
                          <div className="flex items-center md:justify-end">
                            <FiMapPin className="h-4 w-4 mr-1 group-hover:text-primary transition-colors duration-300" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-foreground/80 dark:text-white/90 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {exp.roleSummary && (
                        <p className="text-xs md:text-sm text-primary dark:text-emerald-400 font-medium mb-4">
                          {exp.roleSummary}
                        </p>
                      )}

                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul className="list-disc pl-5 space-y-2 text-sm text-foreground/80 dark:text-white/90 mb-5 leading-relaxed">
                          {exp.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {/* Skills */}
                      <div>
                        <h4 className="text-sm font-medium mb-3 text-foreground/70 dark:text-white/80">
                          {t("techTitle")}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="text-xs cursor-pointer hover:bg-primary hover:text-white transition-all duration-300 group-hover:scale-105"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
