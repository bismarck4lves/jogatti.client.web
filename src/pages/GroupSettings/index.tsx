import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, CircularProgress } from "@mui/material";
import MainContainer from "components/ui/MainContainer";
import PageToolbar from "components/ui/PageToolbar";
import Footer from "components/ui/Footer";
import ButtonPrimary from "components/ui/ButtonPrimary";
import TextField from "components/Shared/TextField";
import groupService from "services/groupService";
import { colors } from "theme";
import GroupActions from "./components/GroupActions";
import JoinRequests from "./components/JoinRequests";
import Members from "./components/Members";


const schema = yup.object({
  name: yup.string().required("Informe o nome do grupo"),
});

type FormData = yup.InferType<typeof schema>;

export default function GroupSettings() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: group } = useQuery({
    queryKey: ["group", id],
    queryFn: () => groupService.retrieve(id!),
    enabled: !!id,
  });

  const { control, handleSubmit, reset } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (group) reset({ name: group.name });
  }, [group, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormData) => groupService.update(id!, { name: data.name! }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["group", id] });
      navigate(-1);
    },
  });

  return (
    <MainContainer>
      <PageToolbar title={t("groupSettings.title")} back={() => navigate(-1)} />

      <Box
        component="form"
        id="group-settings-form"
        onSubmit={handleSubmit((data) => mutate(data))}
      >
        <TextField
          name="name"
          label={t("groupSettings.nameLabel")}
          control={control}
          fullWidth
          autoFocus
        />
      </Box>

      <Box sx={{ mt: 4 }}>
        {group && <GroupActions group={group} />}
        <JoinRequests />
        <Members />
      </Box>

      <Footer>
        <ButtonPrimary type="submit" form="group-settings-form">
          {isPending
            ? <CircularProgress size={20} sx={{ color: colors.textPrimary }} />
            : t("groupSettings.save")}
        </ButtonPrimary>
      </Footer>
    </MainContainer>
  );
}
